# Java 21 + TypeScript Starter

친구와 Java 백엔드 / TypeScript 프론트엔드를 분담해 개발하기 위한 기본 모노레포입니다.

## 구성

- Backend: Java 21, Spring Boot 4.0.7, Gradle, Spring Web, Validation, JPA, H2/PostgreSQL, springdoc OpenAPI
- Frontend: TypeScript, React, Vite
- API: REST + JSON
- Local DB: 기본 H2 메모리 DB
- Optional DB: PostgreSQL 17 via Docker Compose

## 필요 환경

- JDK 21
- Node.js 24 LTS 이상
- Docker Desktop (PostgreSQL을 사용할 때만 필요)

`gradlew`/`gradlew.bat`는 최초 실행 시 Gradle 8.14.3 배포본을 사용자 홈의 `.gradle/custom-wrapper`에 자동으로 준비합니다.

## 1. 백엔드 실행

```bash
cd backend
./gradlew bootRun
```

Windows PowerShell:

```powershell
cd backend
.\gradlew.bat bootRun
```

확인 주소:

- Health API: http://localhost:9680/api/health
- Swagger UI: http://localhost:9680/swagger-ui.html
- H2 Console: http://localhost:9680/h2-console

H2 접속값:

- JDBC URL: `jdbc:h2:mem:starter`
- User Name: `sa`
- Password: 비워두기

## 2. 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 http://localhost:5173 을 엽니다.

Vite 개발 서버가 `/api` 요청을 `http://localhost:9680`으로 프록시합니다.

## 3. PostgreSQL로 전환

루트 폴더에서:

```bash
docker compose up -d
cd backend
SPRING_PROFILES_ACTIVE=postgres ./gradlew bootRun
```

Windows PowerShell:

```powershell
docker compose up -d
cd backend
$env:SPRING_PROFILES_ACTIVE="postgres"
.\gradlew.bat bootRun
```

기본 접속값은 `application-postgres.yml`과 `docker-compose.yml`에 있습니다. 실제 서비스에서는 반드시 비밀번호를 환경변수로 분리하세요.

## 구조

```text
java21-typescript-starter/
├── backend/      # Java 21 + Spring Boot REST API
├── frontend/     # TypeScript + React + Vite
├── docker-compose.yml
└── README.md
```

## 첫 협업 규칙 제안

1. Java DTO와 TypeScript 타입의 필드명 및 null 정책을 맞춥니다.
2. 날짜/시간은 ISO 8601 문자열로 주고받습니다.
3. API를 변경하면 Swagger에서 계약을 먼저 확인합니다.
4. 기능 브랜치는 `feature/기능명`, 버그 수정은 `fix/버그명`으로 만듭니다.
5. `.env`, 비밀번호, API 키는 Git에 커밋하지 않습니다.

## 다음 확장 순서

1. 회원 또는 게시글 도메인 추가
2. Flyway DB 마이그레이션 추가
3. 로그인/JWT 인증 추가
4. 프론트 API 클라이언트 자동 생성(OpenAPI Generator) 도입
5. Dockerfile 및 CI/CD 추가
# palette-red
# palette-red
