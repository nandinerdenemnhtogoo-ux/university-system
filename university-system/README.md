# University Course Management System (M.SW322 — Лаборатори №1–6)

## Ажиллуулах
```bash
# 1) Backend (port 3000)
cd backend
npm install
npm run seed        # data/*.json + bcrypt hash-тай хэрэглэгчид үүсгэнэ
npm start

# 2) Frontend (port 3001) — шинэ terminal
cd frontend
npm install
npm run dev         # http://localhost:3001
# Production хэмжилт (Lab 5-6): npm run build && npm run start
```
Demo хэрэглэгч: `admin/Admin123!` · `teacher1/Teacher123!` · `student1/Student123!`

## Лаборатори → код
| Lab | Агуулга | Файл |
|---|---|---|
| 1 | Student/Course CRUD, 404/400/201/204, search/filter | backend/routes/crud.js, routes/index.js |
| 2 | Department/Teacher/Room, relationship matrix | backend/routes/relations.js |
| 3-4 | bcrypt, JWT, authenticate/authorize, Next.js login/dashboard/CRUD, CSR/SSR/SSG | backend/middleware, routes/auth.js, frontend/app/* |
| 5-6 | useState, useContext, memo/useMemo/useCallback, caching, next/image, lazy/dynamic | frontend/components, context, app/perf-a |

## Эрхийн бодлого
- Жагсаалт харах: нэвтэрсэн бүгд (admin/teacher/student)
- Course нэмэх/засах, Student бүртгэх/засах: admin, teacher
- Course/Student устгах, Department/Teacher/Room өөрчлөх: admin
- Шинэ бүртгэл → backend өөрөө role="student" гэж тогтооно

## Lab 5-6 хэмжилт
- A хувилбар: `/perf-a` (memo-гүй, шууд import, `<img>`)
- B хувилбар: `/` + `/courses` + `/reports` (memo, useMemo, useCallback, lazy/dynamic, next/image)
- Production build дээр Lighthouse + DevTools Network-оор хэмжиж хүснэгтээ өөрөө бөглөнө.
- SSR/SSG жишээ: `/courses-server`, `/about-courses`, CSR: `/courses-client`

## Анхаарах
- Token нь localStorage-д (сургалтын хувилбар). Бодит системд HttpOnly cookie ашигла.
- `.env` дахь JWT_SECRET-ийг өөрчил, Git-д оруулахгүй.
