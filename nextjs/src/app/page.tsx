import { Suspense } from "react";
import styles from "./page.module.css";

type Student = { id: number; name: string; email: string };
type Lesson = { id: number; title: string; date_inscription: string };

async function fetchFromApi<T>(path: string): Promise<T> {
  const apiUrl = process.env.API_URL ?? "http://localhost:3001";
  const response = await fetch(`${apiUrl}${path}`);
  if (!response.ok) throw new Error(`${path} returned ${response.status}`);
  return response.json() as Promise<T>;
}

// Server Component: runs on the server, so the API URL is never sent to the browser.
async function StudentList() {
  try {
    const students = await fetchFromApi<Student[]>("/students");
    if (students.length === 0) return <p>No students yet. Add one with the API.</p>;
    return (
      <ul className={styles.list}>
        {students.map((student) => (
          <li key={student.id}>
            <strong>{student.name}</strong> — {student.email}
          </li>
        ))}
      </ul>
    );
  } catch (error) {
    return (
      <p className={styles.error}>
        Could not reach the Nest API: {error instanceof Error ? error.message : "unknown error"}
      </p>
    );
  }
}

async function LessonList() {
  try {
    const lessons = await fetchFromApi<Lesson[]>("/lessons");
    if (lessons.length === 0) return <p>No lessons yet. Add one with the API.</p>;
    return (
      <ul className={styles.list}>
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <strong>{lesson.title}</strong> — inscribed on {lesson.date_inscription}
          </li>
        ))}
      </ul>
    );
  } catch (error) {
    return (
      <p className={styles.error}>
        Could not reach the Nest API: {error instanceof Error ? error.message : "unknown error"}
      </p>
    );
  }
}

export default function Home() {
  return (
    <main className={styles.page}>
      <h1>Etudiant — TypeORM learning app</h1>
      <p className={styles.subtitle}>Next.js client talking to the NestJS API on port 3001.</p>

      <section>
        <h2>Students</h2>
        <Suspense fallback={<p>Loading students...</p>}>
          <StudentList />
        </Suspense>
      </section>

      <section>
        <h2>Lessons</h2>
        <Suspense fallback={<p>Loading lessons...</p>}>
          <LessonList />
        </Suspense>
      </section>
    </main>
  );
}
