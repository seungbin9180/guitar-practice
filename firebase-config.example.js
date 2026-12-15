/* 학원 기능 서버 설정 예시
   GitHub 저장소에 firebase-config.js 라는 새 파일을 만들고, 아래 내용을 붙여 넣은 뒤
   "..." 자리를 Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)의 firebaseConfig 값으로 바꿔요.
   firebase-config.js 가 없으면 학원 기능이 화면에 나오지 않아요(나머지 기능은 그대로).
   이 값들은 앱에 공개돼도 괜찮은 값이에요. 데이터 보호는 Firestore 보안 규칙(firestore.rules)이 맡아요. */
window.FB_CFG = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
