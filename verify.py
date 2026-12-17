#!/usr/bin/env python3
"""
AI Study Lab — 로컬 검증 스크립트 (Playwright headless Chromium)

사용:
  python3 verify.py --base http://127.0.0.1:3111 --shots

검사 항목
  · 콘솔 에러 / 페이지 에러 0건
  · KPI 숫자(24 / 5 / 14 / 6), 카드 24건
  · 검색·유형 필터·단계 필터
  · 뷰어 6유형 열림 + PDF 페이지 넘김 + 메모 저장 + 단계 변경 반영
  · 갤러리 6행 · 기획안 탭
  · 다크 모드 · 모바일(390×844) 가로 오버플로 0
"""

import argparse
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

SHOTS = Path(__file__).parent / "preview"
errors = []


def check(cond, label):
    print(("  ✓ " if cond else "  ✗ ") + label)
    if not cond:
        errors.append(label)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:3111")
    ap.add_argument("--shots", action="store_true")
    args = ap.parse_args()

    SHOTS.mkdir(exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        console_errors, page_errors = [], []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))

        page.goto(args.base + "/", wait_until="networkidle")

        print("· 대시보드")
        kpis = page.eval_on_selector_all("[data-kpi], .kpi-num b", "els => els.map(e => e.textContent.trim())")
        check(kpis[:4] == ["24", "5", "14", "6"], f"KPI 24 / 5 / 14 / 6 → {kpis[:4]}")
        check(page.locator(".card").count() == 24, f"카드 24건 → {page.locator('.card').count()}")
        check(page.locator(".hm-cell").count() == 84, f"히트맵 84칸 → {page.locator('.hm-cell').count()}")
        check(page.locator(".pipe-step").count() == 4, "파이프라인 4단계")
        check("데모" in page.locator(".mode-banner").inner_text(), "데모 모드 배너 표시")
        if args.shots:
            page.screenshot(path=str(SHOTS / "dashboard.png"), full_page=False)

        print("· 검색 / 필터")
        page.fill("#searchInput, .search input", "claude")
        page.wait_for_timeout(200)
        n_search = page.locator(".card").count()
        check(0 < n_search < 24, f"검색 'claude' → {n_search}건")
        page.click(".search .clear")
        page.wait_for_timeout(150)
        page.click(".chip[data-chip='pdf']")
        page.wait_for_timeout(150)
        check(page.locator(".card").count() == 4, f"유형 PDF → {page.locator('.card').count()}건")
        page.click(".chip[data-chip='all']")
        page.click(".pipe-step:nth-child(3)")  # 만들어봄
        page.wait_for_timeout(150)
        check(page.locator(".card").count() == 6, f"단계 '만들어봄' → {page.locator('.card').count()}건")
        page.click(".pipe-step:nth-child(3)")
        page.wait_for_timeout(150)

        print("· 뷰어 (6유형)")
        expected = {"sns": "pv-sns", "web": "pv-web", "pdf": "pv-pdf", "docx": "pv-docx", "gdoc": "pv-gdoc", "artifact": "pv-artifact"}
        for t, cls in expected.items():
            page.click(f".card[data-type='{t}']")
            page.wait_for_selector(".viewer.open", timeout=3000)
            check(page.locator(f".{cls}").count() > 0, f"뷰어 열림 · {t}")
            page.click(".v-close")
            page.wait_for_timeout(120)

        print("· PDF 페이지 · 메모 · 단계")
        page.click(".card[data-type='pdf']")
        page.wait_for_selector(".pdf-stage")
        first = page.locator(".pdf-ctrl span").inner_text()
        page.click(".pdf-ctrl .pbtn >> nth=1")
        page.wait_for_timeout(150)
        second = page.locator(".pdf-ctrl span").inner_text()
        check(first != second, f"PDF 페이지 넘김 {first} → {second}")
        page.fill(".memo-ta", "검증용 메모 — PDF 핵심 문장 인용")
        page.click(".memo-btn, .memo-foot .btn-accent")
        page.wait_for_timeout(300)
        check("저장된 메모" in page.locator(".v-sec .hint").nth(1).inner_text(), "메모 저장 반영")
        page.click(".seg button >> nth=3")  # 완료
        page.wait_for_timeout(300)
        page.click(".v-close")
        page.wait_for_timeout(200)
        kpis2 = page.eval_on_selector_all(".kpi-num b", "els => els.map(e => e.textContent.trim())")
        check(kpis2[2] == "15", f"단계 변경 → 완료 15건 ({kpis2})")
        if args.shots:
            page.click(".card[data-type='sns']")
            page.wait_for_selector(".pv-sns")
            page.wait_for_timeout(700)
            page.screenshot(path=str(SHOTS / "viewer-sns.png"))
            page.click(".v-close")

        print("· 갤러리 / 기획안")
        page.click(".rail-nav .nav-btn >> nth=1")
        page.wait_for_timeout(500)
        check(page.locator(".art-row").count() == 6, f"갤러리 결과물 6행 → {page.locator('.art-row').count()}")
        check(page.locator(".src-chip").count() >= 11, f"원자료 칩 {page.locator('.src-chip').count()}개")
        if args.shots:
            page.screenshot(path=str(SHOTS / "gallery.png"))
        page.click(".rail-nav .nav-btn >> nth=2")
        page.wait_for_timeout(500)
        check(page.locator("#plan-compare .cmp").count() == 1, "기획안 비교표 렌더")
        if args.shots:
            page.screenshot(path=str(SHOTS / "plan.png"))

        print("· 다크 모드")
        page.click(".rail-foot .theme-btn")
        page.wait_for_timeout(250)
        theme = page.evaluate("document.documentElement.dataset.theme")
        check(theme == "dark", f"테마 → {theme}")
        page.click(".rail-nav .nav-btn >> nth=0")
        page.wait_for_timeout(200)
        if args.shots:
            page.screenshot(path=str(SHOTS / "dashboard-dark.png"))
        page.click(".rail-foot .theme-btn")
        page.wait_for_timeout(200)

        print("· 모바일 390×844")
        mob = ctx.new_page()
        mob.set_viewport_size({"width": 390, "height": 844})
        mob.goto(args.base + "/", wait_until="networkidle")
        overflow = mob.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(overflow <= 1, f"가로 오버플로 {overflow}px")
        check(mob.locator(".mnav").is_visible(), "모바일 하단 내비 표시")
        if args.shots:
            mob.screenshot(path=str(SHOTS / "mobile.png"))
        mob.click(".card >> nth=0")
        mob.wait_for_timeout(300)
        check(mob.locator(".viewer.open").count() == 1, "모바일 풀스크린 뷰어")
        if args.shots:
            mob.screenshot(path=str(SHOTS / "mobile-viewer.png"))

        print("· 로그인 화면")
        login = ctx.new_page()
        login.goto(args.base + "/login", wait_until="networkidle")
        check(login.locator(".gate-card").count() == 1, "로그인 카드 렌더")
        if args.shots:
            login.screenshot(path=str(SHOTS / "login.png"))

        print("\n· 콘솔")
        check(not console_errors, f"콘솔 에러 {len(console_errors)}건 {console_errors[:3]}")
        check(not page_errors, f"페이지 에러 {len(page_errors)}건 {page_errors[:3]}")

        browser.close()

    print("\n결과:", "PASS" if not errors else f"FAIL ({len(errors)}건)")
    for e in errors:
        print("  -", e)
    sys.exit(0 if not errors else 1)


if __name__ == "__main__":
    main()
