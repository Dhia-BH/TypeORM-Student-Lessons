import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LessonsStudent } from '../lessons-student/lessons-student.entity';
import { Student } from '../students/student.entity';
import { Lesson } from './lesson.entity';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson)
    private readonly lessons: Repository<Lesson>,
    @InjectRepository(LessonsStudent)
    private readonly links: Repository<LessonsStudent>,
  ) {}

  findAll(): Promise<Lesson[]> {
    return this.lessons.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Lesson> {
    const lesson = await this.lessons.findOne({
      where: { id },
      relations: { studentLinks: { student: true } },
    });
    if (!lesson) throw new NotFoundException(`Lesson #${id} not found`);
    return lesson;
  }

  create(data: { title: string; date_inscription: string }): Promise<Lesson> {
    return this.lessons.save(this.lessons.create(data));
  }

  async findStudents(lessonId: number): Promise<Student[]> {
    const rows = await this.links.find({
      where: { lessonId },
      relations: { student: true },
    });
    return rows.map((row) => row.student);
  }
}
