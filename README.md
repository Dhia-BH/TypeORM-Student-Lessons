# Etudiant — TypeORM learning project

Minimal full-stack setup: **NestJS API + TypeORM + PostgreSQL**, with a small **Next.js** client.

## Layout

```
Etudiant-TypeORM/
├── docker-compose.yml        # PostgreSQL container
├── nestjs/               # NestJS API (port 3001)
│   ├── .env                  # local DB + port configuration (gitignored)
│   ├── .env.example
│   └── src/
│       ├── main.ts
│       ├── app.module.ts     # TypeOrmModule.forRoot(...)
│       ├── students/         # Student entity, module, service, controller
│       ├── lessons/          # Lesson entity, module, service, controller
│       └── lessons-student/  # junction entity for the many-to-many relation
└── nextjs/               # Next.js App Router client (port 3000)
    ├── .env                  # API_URL=http://localhost:3001 (gitignored)
    ├── .env.example
    └── src/app/page.tsx      # server component that fetches the API
```

## Run it

1. Start PostgreSQL (from this folder):

   ```bash
   docker compose up -d
   ```

   The container is named `etudiant-postgres`. Host port **5433** maps to Postgres port 5432
   inside the container (5432 was already used by another container on this machine).

2. Start the API:

   ```bash
   cd nestjs
   npm install
   npm run start:dev
   ```

   It listens on **http://localhost:3001**. On first start TypeORM creates `students`,
   `lessons` and `lessons_student` automatically (`synchronize: true`).

3. Start the client:

   ```bash
   cd nextjs
   npm install
   npm run dev
   ```

   Open **http://localhost:3000**. The page fetches data from the Nest API.

## Database

Connection details (see `nestjs/.env`):

| Setting  | Value         |
| -------- | ------------- |
| host     | localhost     |
| port     | 5433          |
| user     | postgres      |
| password | postgres      |
| database | etudiant_db   |

Tables created from the entities:

| Table             | Columns                                                    |
| ----------------- | ---------------------------------------------------------- |
| `students`        | `id` (PK), `name`, `email` (unique)                         |
| `lessons`         | `id` (PK), `title`, `date_inscription` (Postgres `date`)    |
| `lessons_student` | `id` (PK), `studentId` (FK), `lessonId` (FK)                |

The junction table has `ON DELETE CASCADE` foreign keys: deleting a student or a lesson
removes its enrolment rows.

## The many-to-many relation

A student can attend many lessons and a lesson can have many students. TypeORM's shortcut is
`@ManyToMany()` + `@JoinTable()`, but that junction table is hidden and cannot hold extra
columns. Because you asked for a middle entity named `LessonsStudent`, the project uses the
explicit junction-entity pattern (the pattern TypeORM recommends when the relation needs its
own entity):

- `Student.lessonLinks` — `@OneToMany(() => LessonsStudent, link => link.student)`
- `Lesson.studentLinks` — `@OneToMany(() => LessonsStudent, link => link.lesson)`
- `LessonsStudent.student` / `.lesson` — the two `@ManyToOne()` relations that point back
  to each side, plus `studentId` / `lessonId` columns.

One row in `lessons_student` = one enrolment. This is a many-to-many relationship expressed
through an entity you can later extend (for example with a grade or an enrolment date).

## API endpoints

| Method | Path                                  | Purpose                                  |
| ------ | ------------------------------------- | ---------------------------------------- |
| GET    | `/`                                   | Simple health check                      |
| GET    | `/students`                           | List students                            |
| GET    | `/students/:id`                       | One student with his/her lesson links     |
| GET    | `/students/:id/lessons`               | Lessons of a student                     |
| POST   | `/students`                           | Create a student (`name`, `email`)        |
| POST   | `/students/:id/lessons/:lessonId`     | Enrol a student in a lesson              |
| GET    | `/lessons`                            | List lessons                             |
| GET    | `/lessons/:id`                        | One lesson with its student links         |
| GET    | `/lessons/:id/students`               | Students of a lesson                     |
| POST   | `/lessons`                            | Create a lesson (`title`, `date_inscription`) |

Example:

```bash
curl -X POST http://localhost:3001/students \
  -H 'Content-Type: application/json' \
  -d '{"name":"Bob","email":"bob@example.com"}'

curl -X POST http://localhost:3001/lessons \
  -H 'Content-Type: application/json' \
  -d '{"title":"REST APIs","date_inscription":"2026-12-01"}'

curl -X POST http://localhost:3001/students/2/lessons/2
```

## Learning notes

- `synchronize: true` is convenient while learning: changing an entity updates the tables on
  restart. In production, turn it off and use migrations so you never lose data.
- `logging: true` prints every SQL query TypeORM runs — useful to see what the ORM does.
- `ConfigModule.forRoot({ isGlobal: true })` loads `.env` so credentials are not hardcoded.
- The Next.js page is a Server Component, so `API_URL` stays on the server. Uncached fetches
  are wrapped in `<Suspense>` because Cache Components is enabled in this Next.js version.
