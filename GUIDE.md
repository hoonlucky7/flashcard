# Vite (React) -> Next.js (App Router) 마이그레이션 가이드

이 가이드는 기존 Vite 프로젝트를 Next.js(App Router)로 전환하고, MySQL과 Prisma를 사용하여 풀스택 기능을 구현하는 방법을 설명합니다.

## 1. 필수 프로그램 설치
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (MySQL 컨테이너 실행용)
- [Node.js](https://nodejs.org/) (v18.17.0 이상 권장)

## 2. 프로젝트 초기 설정

### 의존성 설치
터미널에서 다음 명령어를 실행하여 필요한 패키지를 설치합니다.
```bash
npm install
```

### 데이터베이스 실행 (Docker)
Docker Compose를 사용하여 MySQL 컨테이너를 실행합니다.
```bash
docker-compose up -d
```

### Prisma 설정 및 마이그레이션
Prisma를 사용하여 데이터베이스 스키마를 동기화하고 클라이언트를 생성합니다.
```bash
# 초기 마이그레이션 실행 (테이블 생성)
npx prisma migrate dev --name init

# Prisma Client 생성
npx prisma generate
```

## 3. 웹 서버 실행
Next.js 개발 서버를 실행합니다.
```bash
npm run dev
```
이제 [http://localhost:3000](http://localhost:3000)에서 결과를 확인할 수 있습니다.

## 4. 파일 구성 정보
- `docker-compose.yml`: MySQL 8.0 데이터베이스 설정
- `.env`: 데이터베이스 연결 문자열 (`DATABASE_URL`)
- `prisma/schema.prisma`: `Item` 모델 정의
- `lib/prisma.ts`: Prisma Client 싱글톤 인스턴스
- `app/actions.ts`: 데이터 저장을 위한 Server Action
- `app/page.tsx`: 데이터 조회 및 리스트 표시를 위한 Server Component/Page
- `app/layout.tsx`: 기본 레이아웃 및 폰트 설정
- `app/globals.css`: 애플리케이션 스타일링

## 6. 트러블슈팅: Prisma P3014 에러 (Shadow Database)
`npx prisma migrate dev` 실행 시 권한 부족 에러(`P3014`)가 발생할 수 있습니다. 

- **원인**: Prisma가 마이그레이션 중 생성하는 'Shadow Database'를 만들 권한이 현재 DB 사용자에게 없기 때문입니다.
- **해결**: `.env` 파일의 `DATABASE_URL`을 **root** 계정으로 설정하여 모든 권한을 부여했습니다. 현재 프로젝트의 `.env`는 이미 root 계정을 사용하도록 수정되었습니다:
  ```bash
  DATABASE_URL="mysql://root:rootpassword@localhost:3306/flashcard_db"
  ```
- 만약 여전히 문제가 발생한다면, `npx prisma db push` 명령어를 대신 사용하여 스키마를 동기화할 수도 있습니다.
