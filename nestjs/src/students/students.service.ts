import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from '../lessons/lesson.entity';
import { LessonsStudent } from '../lessons-student/lessons-student.entity';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly students: Repository<Student>,
    @InjectRepository(Lesson)
    private readonly lessons: Repository<Lesson>,
    @InjectRepository(LessonsStudent)
    private readonly links: Repository<LessonsStudent>,
  ) {}

  findAll(): Promise<Student[]> {
    return this.students.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Student> {
    const student = await this.students.findOne({
      where: { id },
      relations: { lessonLinks: { lesson: true } },
    });
    if (!student) throw new NotFoundException(`Student #${id} not found`);
    return student;
  }

  create(data: { name: string; email: string }): Promise<Student> {
    return this.students.save(this.students.create(data));
  }

  // Insert a row in the junction table = enroll a student in a lesson.
  async enroll(studentId: number, lessonId: number): Promise<LessonsStudent> {
    const student = await this.students.findOneBy({ id: studentId });
    if (!student) throw new NotFoundException(`Student #${studentId} not found`);

    const lesson = await this.lessons.findOneBy({ id: lessonId });
    if (!lesson) throw new NotFoundException(`Lesson #${lessonId} not found`);

    const existing = await this.links.findOneBy({ studentId, lessonId });
    if (existing) return existing;

    return this.links.save(this.links.create({ studentId, lessonId }));
  }

  async findLessons(studentId: number): Promise<Lesson[]> {
    const rows = await this.links.find({
      where: { studentId },
      relations: { lesson: true },
    });
    return rows.map((row) => row.lesson);
  }
}
