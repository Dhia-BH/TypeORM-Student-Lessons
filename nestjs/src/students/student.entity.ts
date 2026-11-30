import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { LessonsStudent } from '../lessons-student/lessons-student.entity';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  // One student has many rows in the junction table.
  @OneToMany(() => LessonsStudent, (link) => link.student)
  lessonLinks: LessonsStudent[];
}
