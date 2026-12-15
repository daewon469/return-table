# 앱 만들기

## Android (설치 파일 APK)
1. GitHub 저장소 Actions 탭 > "Build Android APK" > Run workflow
2. 5~10분 뒤 실행 결과 하단 Artifacts의 `yield-calculator-debug-apk` 다운로드 (zip 안에 app-debug.apk)
3. 안드로이드 폰으로 옮겨 설치 (설정에서 "알 수 없는 앱 설치" 허용 필요)

디버그 APK는 테스트·내부 배포용입니다. Play 스토어 등록에는 서명된 AAB가 필요합니다.

## iOS
Mac + Xcode + Apple Developer 계정(연 99달러)이 필요합니다.
`npm install && npm run build:web && npx cap add ios && npx cap sync ios && npx cap open ios`

## 앱 ID
`capacitor.config.json`의 appId(com.daewon.yieldcalc)는 스토어 등록 전에 본인 도메인 기준으로 바꾸세요. 등록 후에는 변경할 수 없습니다.
