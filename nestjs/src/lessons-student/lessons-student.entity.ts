import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Lesson } from '../lessons/lesson.entity';
import { Student } from '../students/student.entity';

/**
 * Junction (join) table for the Student <-> Lesson many-to-many relation.
 * Each row means: "this student is enrolled in this lesson".
 */
@Entity('lessons_student')
export class LessonsStudent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  studentId: number;

  @Column()
  lessonId: number;

  @ManyToOne(() => Student, (student) => student.lessonLinks, {
    onDelete: 'CASCADE',
  })
  student: Student;

  @ManyToOne(() => Lesson, (lesson) => lesson.studentLinks, {
    onDelete: 'CASCADE',
  })
  lesson: Lesson;
}
