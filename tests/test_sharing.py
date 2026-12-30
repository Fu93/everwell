"""Run with pytest and Playwright Chromium. No server, accounts or health records."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import shutil

import pytest
from playwright.sync_api import sync_playwright


@pytest.fixture
def page():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page(viewport={"width": 1360, "height": 1120})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        # Offline tests exercise the app's own .hidden rule without a CSS CDN.
        page.route("https://**/*", lambda r: r.fulfill(body="window.tailwind={};")
                   if r.request.resource_type == "script" else r.abort())
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(
            SimpleHTTPRequestHandler, directory=Path(__file__).resolve().parents[1]))
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            page.set_default_timeout(5000)
            page.goto(f"http://127.0.0.1:{server.server_port}/app.html")
            yield page
        finally:
            browser.close()
            server.shutdown()
            server.server_close()
            thread.join()
        assert not errors


def click(page, name):
    target = page.locator("#" + name)
    assert target.is_visible(), name
    target.evaluate("el => el.click()")


def toggle(page):
    click(page, "btnP_senior")
    click(page, "tab_caregiver")
    click(page, "btnSeniorManageGdpr")
    click(page, "toggleSharing")


def test_pause_revokes_family_views_until_senior_resumes(page):
    click(page, "btnP_caregiver")
    click(page, "tab_trends")
    assert page.is_visible("#viewTrends")
    toggle(page)
    assert page.inner_text("#toggleSharing").strip() == "Resume all sharing"
    page.evaluate("switchLanguage('it')")
    assert "Riprendi" in page.inner_text("#toggleSharing")
    click(page, "btnP_caregiver")
    page.evaluate("switchLanguage('zh'); setScenario('yellow'); switchTab('circle'); handleIslandAction(); toggleSharing()")
    assert "暫停" in page.inner_text("#familyPaused")
    for name in ("viewCaregiver", "viewTrends", "viewCaregiverCircle", "dynamicIslandContainer",
                 "appBottomNavBar", "mSheet", "scenarioControlsContainer"):
        assert not page.is_visible("#" + name), name
    toggle(page)
    click(page, "btnP_caregiver")
    assert page.is_visible("#viewTrends") and page.is_visible("#dynamicIslandContainer")
    assert not page.is_visible("#familyPaused")


def test_pause_filters_only_the_selected_senior_and_stale_workflows(page):
    click(page, "btnP_coordinator")
    page.evaluate("openCoordinatorDetail('grossi'); sendReferral('grossi')")
    page.fill("#coordVisitNotes", "private test note")
    click(page, "btnP_doctor")
    page.evaluate("openDocRecord('grossi', 'patients')")
    assert "Giuseppe Rossi" in page.inner_text("#docRecordHeader")
    toggle(page)
    click(page, "btnP_doctor")
    assert "Giuseppe Rossi" not in page.inner_text("#docPatientsList")
    assert page.evaluate("!!wsPatient('giuseppe') && !wsPatient('grossi')")
    page.evaluate("openDocRecord('grossi'); switchDocSubTab('record')")
    assert not page.is_visible("#docRecordView")
    click(page, "wsTab_docReferrals")
    assert "Giuseppe Rossi" not in page.inner_text("#docReferralsList")
    for tab in ("summary", "fhir"):
        click(page, "btnDocTab_" + tab)
        assert page.is_visible("#consultationPaused")
        assert not page.is_visible("#lblDocPrintBtn")
        assert not page.is_visible("#docSummaryView") and not page.is_visible("#docFhirView")
    page.evaluate("navigator.clipboard.writeText = () => {throw Error('copy blocked')}; copyFhirJson()")
    click(page, "btnP_coordinator")
    page.evaluate("openCoordinatorDetail('grossi'); sendReferral('grossi'); setScenario('blue'); switchLanguage('it')")
    assert "Giuseppe Rossi" not in page.inner_text("#coordClientCardsContainer")
    assert page.evaluate("visibleRoster().length") == 12
    click(page, "btnCoordSubTab_detail")
    assert page.input_value("#coordVisitNotes") == ""
    assert "Giuseppe Rossi" not in page.inner_text("#coordSubView_detail")
    assert page.evaluate("hospitalReferrals.length === 1 && !wsReferralFor('grossi')")
    toggle(page)
    click(page, "btnP_doctor")
    click(page, "btnDocTab_summary")
    assert page.is_visible("#docSummaryView")
    click(page, "wsTab_docReferrals")
    assert "Giuseppe Rossi" in page.inner_text("#docReferralsList")
    click(page, "btnP_coordinator")
    assert page.evaluate("visibleRoster().length") == 13


def test_paused_record_stays_out_of_print_and_translated_views(page):
    click(page, "btnP_coordinator")
    page.evaluate("openCoordinatorDetail('grossi'); sendReferral('grossi')")
    toggle(page)
    # Check the rendered text. The simulated source records still live in memory.
    for language in ("en", "zh", "it"):
        page.evaluate("language => switchLanguage(language)", language)
        for role, switch, views in (
            ("caregiver", "switchTab", ("today", "trends", "circle")),
            ("doctor", "switchDocSubTab", ("patients", "referrals", "summary", "fhir", "record")),
            ("coordinator", "switchCoordSubTab", ("priorities", "detail", "how")),
        ):
            click(page, "btnP_" + role)
            for view in views:
                page.evaluate(f"view => {switch}(view)", view)
                for medium in ("screen", "print"):
                    page.emulate_media(media=medium)
                    rendered = page.inner_text("body")
                    assert "Giuseppe Rossi" not in rendered, (language, role, view, medium)
                    assert "CGM 112" not in rendered
                    assert not page.is_visible("#docSummaryView")
                    assert not page.is_visible("#docFhirView")
                page.emulate_media(media="screen")
    page.reload()
    click(page, "btnP_caregiver")
    assert page.is_visible("#viewCaregiver")
    assert page.evaluate("visibleRoster().length") == 13
