"""Run with Python 3, Playwright and Chromium from any working directory."""
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright


class Site(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(Path(__file__).resolve().parents[1]), **kwargs)

    def translate_path(self, path):
        return super().translate_path(path.removeprefix("/euca_design"))

    def log_message(self, *args):
        pass


@contextmanager
def local_site():
    with ThreadingHTTPServer(("127.0.0.1", 0), Site) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/euca_design/"
        finally:
            server.shutdown()


def check(page, url, width):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.set_default_timeout(4000)
    page.goto(url)
    page.evaluate("document.fonts.ready")
    assert page.evaluate("document.documentElement.scrollWidth") <= width
    page.click(".intro [data-quote]")
    page.click("#forward")
    assert "1" in page.inner_text("#stepLabel")
    page.check('[value="fence"]')
    page.click("#forward")
    page.check('[value="בית קרקע"]')
    page.check('[value="גינה"]')
    page.click("#forward")
    assert "מטר אורך" in page.inner_text("#answers")
    page.check('[value="עוד לא מדדנו"]')
    page.fill("#town", "   ")
    page.click("#forward")
    assert page.is_visible("#town")
    page.fill("#town", "תל אביב-יפו")
    page.click("#forward")
    page.click("#back")
    assert page.input_value("#town") == "תל אביב-יפו"
    page.fill("#town", "רמת גן")
    page.click("#forward")
    link = urlsplit(page.get_attribute("#handoff", "href"))
    assert link.netloc == "wa.me" and link.path == "/972526503453"
    message = parse_qs(link.query)["text"][0]
    assert all(word in message for word in ("גדר", "בית קרקע", "גינה", "עוד לא מדדנו", "רמת גן"))
    assert "תל אביב" not in message
    page.keyboard.press("Escape")
    assert "רמת גן" not in page.evaluate("JSON.stringify(localStorage)")
    page.click("#choices .pergola")
    assert page.locator("#grid article:visible").count() == 7
    page.click("#selection button")
    assert page.is_checked('[value="pergola"]')
    page.check('[value="כולל סנטף"]')
    page.click("#forward")
    page.check('[value="בניין קומות"]')
    page.check('[value="מרפסת"]')
    page.click("#forward")
    page.check('[value="עוד לא מדדנו"]')
    page.fill("#town","חיפה")
    page.click("#forward")
    draft = parse_qs(urlsplit(page.get_attribute("#handoff","href")).query)["text"][0]
    assert "בניין קומות" in draft and "כולל סנטף" in draft
    page.keyboard.press("Escape")
    page.click("#grid article:visible .save")
    page.reload()
    page.click('[data-category="saved"]')
    assert page.locator("#grid article:visible").count() == 1
    page.click("#grid article:visible .open")
    shared = page.url
    assert "#project/" in shared
    assert shared in parse_qs(urlsplit(page.get_attribute("#likeThis", "href")).query)["text"][0]
    page.keyboard.press("Escape")
    page.wait_for_url(url)
    page.goto(shared)
    page.wait_for_selector("#gallery[open]")
    page.keyboard.press("ArrowLeft")
    assert page.url != shared
    page.keyboard.press("Escape")
    page.click(".filters button:first-child")
    page.click("#more")
    assert page.evaluate("""async () => {
        const list = Array.from(document.querySelectorAll('#grid img'));
        await Promise.all(list.map(i=>{i.loading="eager"; return i.decode()}));
        return list.length >= 11 && new Set(list.map(i=>i.src)).size===list.length;
    }""")
    page.click("#strip button")
    page.wait_for_function("document.querySelector('video').currentTime > 0")
    page.keyboard.press("Escape")
    page.click("#access")
    for setting in ("large","contrast","motion"):
        page.check("#"+setting)
    page.keyboard.press("Escape")
    assert page.evaluate("document.documentElement.scrollWidth") <= width
    page.click("#estimate button")
    assert page.evaluate("document.querySelector('#quote').scrollWidth <= document.querySelector('#quote').clientWidth")
    page.keyboard.press("Escape")
    for path in ("privacy.html","accessibility.html","404.html"):
        page.goto(url + path)
        assert page.is_visible("h1")
    assert not errors, errors
    print(width, "passed")


if __name__ == "__main__":
    with sync_playwright() as pw, local_site() as url:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
        for width in (390, 1440, 320, 820, 1080):
            page = browser.new_page(viewport={"width": width, "height": 844},
                                    reduced_motion="reduce",has_touch=width<900)
            check(page, url, width)
            page.close()
        browser.close()
