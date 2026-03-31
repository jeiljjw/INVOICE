# 3초 인보이스 - 프로젝트 README

## 🧾 소개

**3초 인보이스**는 극도로 단순한 인보이스 생성기입니다. 로그인 없이 3초 만에 인보이스를 생성할 수 있습니다.

## ✨ 주요 기능

- **무료 PDF 생성**: 로그인 없이 바로 PDF 다운로드
- **실시간 미리보기**: 입력 중 PDF 스타일로 미리보기
- **다국 통화 지원**: USD, EUR, KRW 등
- **세금 계산**: 자동 세금 계산
- **프리미엄 기능** ($5/월):
  - 이메일로 인보이스 전송
  - 인보이스 저장 및 재발행
  - 미납 알림 자동 전송

## 🛠️ 기술 스택

- **프론트엔드**: React 19 + TypeScript + Vite
- **스타일링**: Tailwind CSS
- **상태 관리**: Zustand
- **인증**: Firebase Auth (매직 링크)
- **데이터베이스**: Firestore
- **결제**: Stripe
- **이메일**: Resend
- **PDF 생성**: jsPDF + html2canvas
- **배포**: Cloudflare Pages

## 🚀 빠른 시작

### 1. 저장소 클론
```bash
git clone https://github.com/your-username/3sec-invoice.git
cd 3sec-invoice
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
```bash
cp .env.example .env
# .env 파일에 Firebase, Stripe, Resend 키 입력
```

### 4. 개발 서버 실행
```bash
npm run dev
```

### 5. 빌드
```bash
npm run build
```

## 📁 프로젝트 구조

```
3sec-invoice/
├── src/
│   ├── components/      # React 컴포넌트
│   │   ├── Header.tsx
│   │   ├── LoginModal.tsx
│   │   ├── EmailModal.tsx
│   │   ├── InvoiceForm.tsx
│   │   ├── InvoicePreview.tsx
│   │   ├── InvoiceList.tsx
│   │   ├── ItemRow.tsx
│   │   └── PremiumBadge.tsx
│   ├── hooks/           # 커스텀 훅
│   │   ├── useAuth.ts
│   │   ├── useInvoices.ts
│   │   ├── useSubscription.ts
│   │   └── useEmailSender.ts
│   ├── store/           # Zustand 상태
│   │   └── invoiceStore.ts
│   ├── utils/           # 유틸리티
│   │   ├── firebase.ts
│   │   ├── pdfGenerator.ts
│   │   └── currencyFormatter.ts
│   ├── types/           # TypeScript 타입
│   │   └── invoice.ts
│   └── App.tsx          # 메인 앱
├── public/              # 정적 파일
├── docs/                # 문서
│   └── superpowers/
│       └── specs/       # 설계 문서
├── .env.example         # 환경 변수 템플릿
├── DEPLOYMENT.md        # 배포 가이드
└── README.md            # 이 파일
```

## 📝 설계 문서

- [설계 문서](docs/superpowers/2026-03-31-extreme-simple-invoice-generator-design.md)
- [구현 계획](docs/superpowers/2026-03-31-extreme-simple-invoice-generator-plan.md)
- [배포 가이드](DEPLOYMENT.md)

## 💰 수익화

| 플랜 | 가격 | 기능 |
|------|------|------|
| **무료** | $0 | PDF 생성 |
| **프리미엄** | $5/월 | 이메일 전송, 저장, 리마인더 |

## 🎯 성공 지표 (3개월)

- 월 활성 사용자: 1,000명
- 프리미엄 전환율: 10%
- 월 수익: $500

## 📞 연락처

- **이메일**: your@email.com
- **트위터**: @your_twitter
- **GitHub**: github.com/your-username

## 📄 라이선스

MIT License

---

**© 2026 3초 인보이스. 3초 만에 인보이스를 생성하세요.** 🚀
