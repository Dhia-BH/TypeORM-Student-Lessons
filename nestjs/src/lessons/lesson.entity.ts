import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { LessonsStudent } from '../lessons-student/lessons-student.entity';

@Entity('lessons')
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  // Postgres "date" column -> string in "YYYY-MM-DD" format.
  @Column({ type: 'date' })
  date_inscription: string;

  // One lesson has many rows in the junction table.
  @OneToMany(() => LessonsStudent, (link) => link.lesson)
  studentLinks: LessonsStudent[];
}
