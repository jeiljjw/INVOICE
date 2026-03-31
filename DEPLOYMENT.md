# 배포 가이드 (Deployment Guide)

**3초 인보이스**를 Cloudflare Pages에 배포하는 방법을 설명합니다.

---

## 1. 사전 준비

### 1.1 Firebase 프로젝트 설정
1. [Firebase Console](https://console.firebase.google.com/)에서 프로젝트 생성
2. Authentication → Sign-in method → Email/Password 활성화
3. "Email link (passwordless sign-in)" 활성화
4. Firestore Database → 데이터베이스 생성
5. 프로젝트 설정 → 웹 앱 추가 → 구성 정보 복사

### 1.2 Stripe 설정 (선택사항)
1. [Stripe Dashboard](https://dashboard.stripe.com/)에서 계정 생성
2. Products → 프리미엄 구독 상품 생성 ($5/월)
3. API 키 복사 (Publishable key)

### 1.3 Resend 설정 (선택사항)
1. [Resend](https://resend.com/)에서 계정 생성
2. API 키 생성
3. 도메인 인증 (프로덕션용)

---

## 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 값을 설정하세요:

```env
# Firebase 설정
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef

# Stripe 설정 (선택)
VITE_STRIPE_PUBLIC_KEY=pk_test_your_key

# Resend 설정 (서버용)
RESEND_API_KEY=re_your_key
```

---

## 3. Cloudflare Pages 배포

### 3.1 Cloudflare 계정 설정
1. [Cloudflare](https://cloudflare.com/)에서 계정 생성
2. Workers & Pages → Create application → Pages → Connect to Git

### 3.2 GitHub 저장소 연결
1. GitHub에 저장소 푸시
2. Cloudflare에서 저장소 선택
3. 빌드 설정:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variables**: 위의 환경 변수 추가

### 3.3 배포
```bash
# 로컬에서 빌드 테스트
npm run build

# Cloudflare CLI로 배포 (선택)
npm install -g wrangler
wrangler pages project create 3sec-invoice
wrangler pages deploy dist
```

---

## 4. 커스텀 도메인 연결 (선택)

1. Cloudflare Pages → Custom domains → Set up a custom domain
2. 도메인 입력 (예: 3sec-invoice.com)
3. DNS 레코드 자동 설정

---

## 5. Firebase 보안 규칙 설정

### 5.1 Firestore 규칙
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 인보이스 컬렉션
    match /invoices/{invoiceId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
    
    // 구독 컬렉션
    match /subscriptions/{userId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == userId;
    }
  }
}
```

### 5.2 Authentication 설정
1. Firebase Console → Authentication → Settings
2. Authorized domains에 Cloudflare 도메인 추가

---

## 6. Product Hunt 출시 가이드

### 6.1 준비물
- [ ] 스크린샷 3-5장 (데스크톱 + 모바일)
- [ ] 제품 설명 (태그라인 + 상세 설명)
- [ ] 로고 (240x240 PNG)
- [ ] 데모 비디오 (선택, 1-2분)

### 6.2 출시 전략
1. **출시일**: 화요일 또는 수요일 (PST 기준 오전 12:01)
2. **사전 홍보**: 트위터/X에서 출시 예고
3. **출시 당일**: Product Hunt + 트위터 + 인디 해커스 동시 게시
4. **후속**: 사용자 피드백 수집 및 빠른 개선

### 6.3 제품 설명 예시
```
🧾 3초 인보이스 - 3초 만에 인보이스를 생성하세요!

안녕하세요, 메이커 여러분! 👋

프리랜서로서 인보이스 작성에 얼마나 많은 시간을 쓰시나요?

3초 인보이스는 극도로 단순한 인보이스 생성기입니다:
✅ 로그인 없이 바로 사용
✅ 3단계: 항목 입력 → 미리보기 → PDF 다운로드
✅ 무료로 PDF 생성 (프리미엄: 이메일 전송 $5/월)

기술 스택: React + Tailwind CSS + Firebase + Stripe

지금 바로 사용해보세요! 🚀
```

---

## 7. 마케팅 채널

| 채널 | 전략 | 예상 효과 |
|------|------|-----------|
| **Product Hunt** | 출시일 집중 홍보 | 높은 초기 트래픽 |
| **Twitter/X** | 빌드인퍼블릭, 출시 트윗 | 지속적인 관심 |
| **인디 해커스** | 포럼 게시 | 인디 해커 커뮤니티 |
| **Reddit** | r/SaaS, r/freelance | 타겟 사용자 |
| **한국 커뮤니티** | 슬리드, 오픈채팅 | 한국 사용자 |

---

## 8. 출시 후 체크리스트

- [ ] Firebase 프로젝트 생성 및 설정
- [ ] 환경 변수 설정 (.env)
- [ ] Cloudflare Pages 배포
- [ ] 커스텀 도메인 연결 (선택)
- [ ] Firebase 보안 규칙 설정
- [ ] 스크린샷 촬영
- [ ] Product Hunt 프로필 작성
- [ ] 출시일 설정
- [ ] 트위터 홍보 계획
- [ ] 사용자 피드백 수집 채널 설정

---

## 문서 메타데이터

- **버전**: 1.0
- **최종 수정일**: 2026-03-31
- **상태**: 완료
