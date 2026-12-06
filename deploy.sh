#!/usr/bin/env bash
# aidodo.kr GitHub Pages 배포 스크립트
# 사용: bash deploy.sh stage1   (CNAME 없이 github.io 주소로 먼저 동작 확인)
#       bash deploy.sh stage2   (CNAME 추가 + 커스텀 도메인 설정)
#       bash deploy.sh verify   (현재 상태 점검)
#       bash deploy.sh status   (GitHub Pages API 상태만 출력)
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

wait_build() {
  local i status
  for i in $(seq 1 40); do
    status=$(gh api "repos/$REPO/pages" --jq '.status' 2>/dev/null)
    echo "  build status: ${status:-unknown} ($i)"
    [ "$status" = "built" ] && return 0
    sleep 15
  done
  return 1
}

case "${1:-}" in
  stage1)
    need_repo
    say "1) CNAME 없이 푸시 (github.io 주소 확인용)"
    [ -f CNAME ] && mv CNAME CNAME.pending
    rm -rf .git/index.lock 2>/dev/null
    git add -A && git commit -q -m "deploy: 작가 리노 홈페이지 (github.io 1단계)" 2>/dev/null
    push_main || exit 1
    say "2) GitHub Pages 활성화 (main / 루트)"
    gh api -X POST "repos/$REPO/pages" \
      -f 'source[branch]=main' -f 'source[path]=/' >/dev/null 2>&1 \
      || echo "  (이미 활성화되어 있거나 API 오류 — 상태를 확인합니다)"
    wait_build
    say "3) github.io 동작 확인"
    code=$(curl -sS -o /tmp/aidodo-index.html -w '%{http_code}' -m 30 "$SITE")
    echo "  HTTP $code  $SITE"
    grep -o '<title>[^<]*</title>' /tmp/aidodo-index.html | head -1
    if [ "$code" = "200" ]; then
      say "1단계 완료 — 2단계는: bash deploy.sh stage2"
    else
      say "1단계 미완 — Pages 빌드/도메인 상태를 확인하세요"
    fi
    ;;

  stage2)
    need_repo
    say "1) CNAME($DOMAIN) 추가 후 푸시"
    [ -f CNAME.pending ] && mv CNAME.pending CNAME
    printf '%s\n' "$DOMAIN" > CNAME
    git add -A && git commit -q -m "deploy: 커스텀 도메인 $DOMAIN 연결" 2>/dev/null
    push_main || exit 1
    say "2) GitHub Pages 커스텀 도메인 설정"
    if gh api "repos/$REPO/pages" >/dev/null 2>&1; then
      gh api -X PUT "repos/$REPO/pages" -f "cname=$DOMAIN" >/dev/null && echo "  cname=$DOMAIN 설정됨"
    else
      gh api -X POST "repos/$REPO/pages" \
        -f 'source[branch]=main' -f 'source[path]=/' -f "cname=$DOMAIN" >/dev/null \
        && echo "  Pages 생성 + cname=$DOMAIN 설정됨" \
        || echo "  Pages 생성 실패(권한 확인)"
    fi
    say "3) HTTPS 강제"
    gh api -X PUT "repos/$REPO/pages" -F 'https_enforced=true' >/dev/null 2>&1 \
      && echo "  https_enforced=true" \
      || echo "  https_enforced 설정 실패(인증서 발급 전이면 나중에 재시도)"
    gh api "repos/$REPO/pages" --jq '{status,cname,html_url,https_certificate:.https_certificate.state}' 2>&1
    say "4) DNS 확인"
    echo "  A     @   185.199.108.153 / .109.153 / .110.153 / .111.153"
    echo "  CNAME www bitcard1-art.github.io"
    python3 -c "import socket;print('  now:',socket.gethostbyname_ex('$DOMAIN'))" 2>/dev/null
    ;;

  verify)
    need_repo
    gh api "repos/$REPO/pages" --jq '{status,cname,html_url,cert:.https_certificate.state}' 2>&1
    for u in "$SITE" "https://$DOMAIN/" "http://$DOMAIN/"; do
      printf '%-45s %s\n' "$u" "$(curl -sS -o /dev/null -w '%{http_code} -> %{redirect_url}' -m 25 "$u" 2>&1)"
    done
    ;;

  status)
    gh api "repos/$REPO/pages" 2>&1 | head -30
    ;;

  *)
    sed -n '1,8p' "$0"
    ;;
esac
