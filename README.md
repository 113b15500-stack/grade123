# 教師個人成績管理系統

依照 `教師個人成績管理系統_第一版開發順序說明文件.md` 實作的第一版 Web 專案。

## 技術

- Frontend: Vue 3, Vite, Vue Router, Firebase Authentication
- Backend: Express, Firebase Admin SDK, Firestore
- API: RESTful API

## 專案結構

```text
grade-management-system/
├─ backend/
│  ├─ src/
│  │  ├─ controllers/
│  │  ├─ firebase/
│  │  ├─ middlewares/
│  │  ├─ routes/
│  │  ├─ services/
│  │  └─ app.js
│  └─ package.json
└─ frontend/
   ├─ src/
   │  ├─ firebase/
   │  ├─ router/
   │  ├─ services/
   │  ├─ stores/
   │  └─ views/
   └─ package.json
```

## Firebase 準備

1. 建立 Firebase Project。
2. 啟用 Authentication 的 Email / Password。
3. 建立測試教師帳號。
4. 建立 Firestore Database。
5. 下載 Firebase Admin service account JSON，放到 `backend/serviceAccountKey.json`。

## 環境設定

```bash
cd grade-management-system
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

填入 `frontend/.env` 的 Firebase Web App 設定，並確認 `backend/.env` 的 `GOOGLE_APPLICATION_CREDENTIALS` 指向 service account JSON。

## 安裝與啟動

```bash
npm run install:all
npm run dev:backend
npm run dev:frontend
```

預設網址：

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`
- Health check: `http://localhost:4000/api/health`

## 已完成第一版功能

- 教師登入與登出
- Firebase ID Token 送到 Express API
- 後端驗證 Token
- 課程 CRUD
- 學生 CRUD
- 評分項目 CRUD
- 評分權重加總檢查
- 成績新增與修改
- 成績總表
- 平均分、最高分、最低分、人數統計

## API

- `GET /api/auth/me`
- `GET /api/courses`
- `POST /api/courses`
- `GET /api/courses/:id`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`
- `GET /api/courses/:courseId/students`
- `POST /api/courses/:courseId/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`
- `GET /api/courses/:courseId/grade-items`
- `POST /api/courses/:courseId/grade-items`
- `PUT /api/grade-items/:id`
- `DELETE /api/grade-items/:id`
- `GET /api/courses/:courseId/grades`
- `POST /api/grades`
- `GET /api/courses/:courseId/grade-summary`
