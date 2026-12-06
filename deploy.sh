#!/usr/bin/env bash
# aidodo.kr GitHub Pages 배포 스크립트
# 사용: bash deploy.sh stage1   (파일 푸시)
#       bash deploy.sh stage2   (CNAME=aidodo.kr 푸시)
#       bash deploy.sh verify   (Pages 상태 + 실주소 응답·제목·링크 점검)
#       bash deploy.sh status   (GitHub Pages API 상태만 출력)
#
# 주의: Pickle의 GitHub App 연결에는 Pages 권한(pages=write)과 Workflows 권한이 없다.
#   - Pages 사이트 생성/커스텀도메인/HTTPS 강제는 settings/pages 화면에서 사람이 설정한다.
#   - .github/workflows/* 푸시는 거부된다(워크플로 우회 배포 불가).
set -uo pipefail

REPO="bitcard1-art/aidodo-lino"
SITE="https://bitcard1-art.github.io/aidodo-lino/"
DOMAIN="aidodo.kr"
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR" || exit 1

say() { printf '\n== %s\n' "$*"; }

need_repo() {
  if ! gh repo view "$REPO" >/dev/null 2>&1; then
    echo "MISSING_REPO: $REPO 저장소가 없거나 이 GitHub 연결에 권한이 없습니다."
    echo "저장소를 만든 뒤(https://github.com/new, Public, README 없이) 다시 실행하세요."
    exit 2
  fi
}

push_main() {
  git remote get-url origin >/dev/null 2>&1 || git remote add origin "https://github.com/$REPO.git"
  git push -u origin main || return 1
}

ui_hint() {
  cat <<EOF

  [사람이 할 일 — 1회] https://github.com/$REPO/settings/pages
   1) Source: Deploy from a branch
   2) Branch: main  /  (root)  -> Save
   3) Custom domain: $DOMAIN  (저장소 CNAME 파일이 있으면 자동 인식)
   4) 인증서 발급 후 "Enforce HTTPS" 체크
EOF
}

try_pages_api() {
  gh api -X POST "repos/$REPO/pages" \
    -f 'source[branch]=main' -f 'source[path]=/' >/dev/null 2>&1 && return 0
  gh api -X PUT "repos/$REPO/pages" -f "cname=$DOMAIN" >/dev/null 2>&1 && return 0
  return 1
}

case "${1:-}" in
  stage1)
    need_repo
    say "1) 파일 푸시 (main)"
    [ -f CNAME ] && mv CNAME CNAME.pending
    rm -rf .git/index.lock 2>/dev/null
    git add -A && git commit -q -m "deploy: 작가 리노 홈페이지" 2>/dev/null
    push_main || exit 1
    say "2) GitHub Pages 활성화 시도"
    if try_pages_api; then
      echo "  API로 Pages 활성화/설정 요청됨"
    else
      echo "  API 권한 없음(pages=write 미부여) — 설정 화면에서 직접 활성화해야 함"
      ui_hint
    fi
    say "3) 상태"
    gh api "repos/$REPO/pages" --jq '{status,cname,https_enforced,cert:.https_certificate.state}' 2>&1
    ;;

  stage2)
    need_repo
    say "1) CNAME($DOMAIN) 반영 후 푸시"
    printf '%s\n' "$DOMAIN" > CNAME
    git add -A && git commit -q -m "deploy: 커스텀 도메인 $DOMAIN 연결" 2>/dev/null
    push_main || exit 1
    say "2) 커스텀 도메인 / HTTPS 강제는 settings/pages 에서 확인"
    try_pages_api || echo "  API 권한 없음(pages=write 미부여) — 화면에서 설정"
    gh api "repos/$REPO/pages" --jq '{status,cname,https_enforced,cert:.https_certificate.state}' 2>&1
    say "3) DNS (정상값)"
    echo "  A     @   185.199.108.153 / .109.153 / .110.153 / .111.153"
    echo "  CNAME www bitcard1-art.github.io"
    ;;

  verify)
    need_repo
    say "1) Pages 상태"
    gh api "repos/$REPO/pages" --jq '{status,cname,https_enforced,cert:.https_certificate.state,cert_domains:.https_certificate.domains}' 2>&1
    say "2) 주소별 응답"
    for u in "http://$DOMAIN/" "https://$DOMAIN/" "https://www.$DOMAIN/" "$SITE"; do
      printf '  %-42s %s\n' "$u" "$(curl -sS -o /dev/null -L -w '%{http_code} -> %{url_effective}' -m 30 "$u" 2>&1 | tail -1)"
    done
    say "3) 실제 페이지 내용"
    tmp="$(mktemp)"
    curl -sS -L -m 30 "https://$DOMAIN/" -o "$tmp" -w '  HTTP %{http_code}  %{size_download} bytes\n'
    grep -o '<title>[^<]*</title>' "$tmp" | sed 's/^/  /'
    grep -oE 'href="https?://[^"]+"' "$tmp" | sort -u | sed 's/^/  link /'
    say "4) 링크 응답"
    for u in $(grep -oE 'href="https?://[^"]+"' "$tmp" | sed 's/href="//;s/"$//' | grep -v "$DOMAIN" | sort -u); do
      printf '  %-60s %s\n' "$u" "$(curl -sS -o /dev/null -L -w '%{http_code}' -m 25 "$u")"
    done
    rm -f "$tmp"
    ;;

  status)
    gh api "repos/$REPO/pages" 2>&1 | head -30
    ;;

  *)
    sed -n '1,12p' "$0"
    ;;
esac
