# VideoBelajar React - Mission Advanced Front End 1

Aplikasi website VideoBelajar berbasis React yang melanjutkan mission
sebelumnya. Data CRUD yang sebelumnya memakai array static sudah dipindahkan ke
API MockAPI dengan Axios, custom hooks, dan Zustand.

## Fitur

- Homepage responsif desktop dan mobile
- Login dan register dengan komponen reusable
- CRUD Course dari API: GET, ADD, UPDATE, DELETE, filter kategori, loading, dan
  error state
- CRUD Learning Planner dari API: GET, ADD, UPDATE status, EDIT, DELETE, dan
  ringkasan progress
- Axios instance dengan interceptor untuk logging request dan error handling
- State management dengan Zustand
- Base URL dan endpoint API disimpan di `.env`

## Konfigurasi MockAPI.io

Base URL:

```env
VITE_API_BASE_URL=https://6a195bfa489e47157519d769.mockapi.io
```

Buka project di MockAPI.io, lalu masuk ke menu resource/schema dan buat
resource berikut.

Buat dua resource di dashboard MockAPI.io:

```txt
courses
learning-plans
```

Schema resource `courses`:

```txt
title, instructor, role, category, price, image, avatar, rating
```

Schema resource `learning-plans`:

```txt
title, category, day, duration, status, priority
```

Jika nama resource berbeda, ubah `.env`:

```env
VITE_COURSES_ENDPOINT=courses
VITE_LEARNING_PLANS_ENDPOINT=learning-plans
```

## Struktur API

```txt
src/services/api/client.js
src/services/api/courses.js
src/services/api/learningPlans.js
src/hooks/useCourses.js
src/hooks/useLearningPlans.js
src/stores/courseStore.js
src/stores/learningPlanStore.js
```

## Menjalankan Project

```bash
npm install
npm run dev
```

Buka `http://127.0.0.1:5173`.

## Seed Data Awal

Setelah resource `courses` dan `learning-plans` dibuat di dashboard MockAPI.io,
jalankan:

```bash
npm run seed:mockapi
```

Script ini akan mengisi data awal dari file static mission sebelumnya. Jika
resource sudah berisi data, script akan melewatinya agar tidak membuat duplikat.

## Build

```bash
npm run build
```
