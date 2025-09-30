# OIDC Client

Next.js 14 기반 OIDC 클라이언트 애플리케이션

## 🔐 보안 설정 (필수)

### 1. 환경 변수 파일 생성

```bash
cp .env.example .env.local
```

### 2. .env.local 파일 수정 (실제 값으로 변경)

```env
# NextAuth Secret (최소 32자 이상의 랜덤 문자열)
AUTH_SECRET=your_random_secret_min_32_characters_change_this

# Client Secret (OIDC Server와 동일하게)
AUTH_OIDC_SERVER_SECRET=your_client_secret_change_this
```

**AUTH_SECRET 생성 방법:**
```bash
openssl rand -base64 32
```

⚠️ **주의**: `.env.local` 파일은 절대 Git에 커밋하지 마세요!

## 🚀 실행 방법

### 1. 패키지 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

### 3. 접속

http://localhost:3003

## 📝 테스트 계정

| 아이디 | 비밀번호 | 이름 | 정보 |
|--------|----------|------|------|
| `student001` | `1234` | 김민준 | 강남센터, 과학 고2 |
| `student002` | `5678` | 이서연 | 성남센터, 사회 고1 |
| `student003` | `9012` | 박준서 | 강남센터, 과학 중3 |

## 🔒 보안 체크리스트

- [ ] `.env.local` 파일에 강력한 AUTH_SECRET 설정
- [ ] `.env.local` 파일이 `.gitignore`에 포함되어 있는지 확인
- [ ] 운영 환경에서는 HTTPS 적용
- [ ] 운영 환경 URL로 변경 (localhost → 실제 도메인)

## 🛠 기술 스택

- Next.js 14.2.18
- NextAuth.js v5
- TypeScript
- Tailwind CSS v3.4.1
