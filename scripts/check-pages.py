"""Exercise the built Pages artifact on a directory-index server with no SPA fallback."""
import os
import shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_pages(site, local_origin, urls):
    canonicals = {urlsplit(url).path: url for url in urls}
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        page = browser.new_page()
        # Skip the background video and third-party embeds during route checks.
        page.route("**/*", lambda route: route.continue_()
                   if route.request.resource_type != "media"
                   and urlsplit(route.request.url).netloc == urlsplit(local_origin).netloc
                   else route.abort())
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        titles = {}
        for path, canonical in canonicals.items():
            target = local_origin + path
            direct = page.goto(target.rstrip("/"), wait_until="domcontentloaded")
            assert direct.status == 200 and page.url == target, target
            assert direct.request.redirected_from, f"No directory redirect for {path}"
            html = direct.text()
            assert '<main ' in html and f'rel="canonical" href="{canonical}"' in html, path
            titles[path] = page.title()
            # The effect adds structured data once the client has mounted.
            expect(page.locator("#seo-jsonld")).to_be_attached()
            expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", canonical)
            reloaded = page.reload(wait_until="domcontentloaded")
            assert reloaded.status == 200 and page.url == target
            expect(page.locator("#seo-jsonld")).to_be_attached()
            expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", canonical)
            assert reloaded.text() == html, f"Inconsistent HTML on reload: {path}"
            if path.endswith("/github-pages-setup/"):
                assert "Fork vCard and open your copy" in html
            nav = set(page.locator('header.site-header a[href^="/"]').evaluate_all(
                "(links) => links.map(link => link.pathname)"
            ))
            assert nav == canonicals.keys(), f"Navigation/sitemap mismatch: {path}"
            print(f"Direct request and reload passed: {path}", flush=True)

        assert len(set(titles.values())) == len(urls), "Two routes returned the same title"
        for path, title in titles.items():
            page.locator(f'header.site-header a[href="{path}"]').click()
            expect(page).to_have_url(local_origin + path)
            expect(page).to_have_title(title)
            expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", canonicals[path])
            expect(page.locator("main")).to_be_visible()
        page.go_back()
        expect(page).to_have_title(list(titles.values())[-2])
        page.go_forward()
        expect(page).to_have_title(list(titles.values())[-1])
        assert page.request.get(local_origin + site + "unknown-test-route/").status == 404
        assert not errors, errors
        print("Navigation, browser history, sitemap, and missing-page checks passed.")
        browser.close()


if __name__ == "__main__":
    dist = Path("dist").resolve()
    urls = [loc.text for loc in ElementTree.parse(dist / "sitemap.xml").iterfind(".//{*}loc")]
    assert urls and len(urls) == len(set(urls))
    home = min(urls, key=len)
    site = urlsplit(home).path
    assert all(url.startswith(home) and url.endswith("/") for url in urls)
    listed_files = {dist / url.removeprefix(home) / "index.html" for url in urls}
    assert listed_files == set(dist.rglob("index.html")), "Published pages and sitemap differ"
    with TemporaryDirectory() as tmp:
        shutil.copytree(dist, Path(tmp) / site.strip("/"), dirs_exist_ok=True)
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=tmp)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                check_pages(site, f"http://127.0.0.1:{server.server_port}", urls)
            finally:
                server.shutdown()
