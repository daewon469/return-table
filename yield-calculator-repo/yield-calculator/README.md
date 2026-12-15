# 분양 수익률 분석기

분양 부동산(아파트, 도시형생활주택, 오피스텔, 생활형숙박시설, 상가, 지식산업센터)의 투자수익률과 대출 가능 금액을 계산하고, 제목·닉네임·저장일과 함께 기록하는 웹앱입니다.

## 구조
- `index.html` : 앱 전체 (HTML/CSS/JS 단일 파일)
- `manifest.webmanifest`, `sw.js`, `icons/` : 홈 화면 설치(PWA)용
- `.github/workflows/pages.yml` : main 브랜치에 푸시하면 GitHub Pages로 자동 배포

## 배포
저장소 Settings > Pages > Source 를 **GitHub Actions** 로 설정하면 됩니다.
주소: `https://<계정>.github.io/<저장소명>/`

## 로드맵
1. 웹사이트 (현재)
2. PWA 설치형 앱 (적용됨)
3. 스토어 앱: Capacitor로 iOS/Android 패키징
4. 서버 DB 연동 (기록 공유, 로그인)
