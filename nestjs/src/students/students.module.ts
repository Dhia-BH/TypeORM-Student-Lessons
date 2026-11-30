import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lesson } from '../lessons/lesson.entity';
import { LessonsStudent } from '../lessons-student/lessons-student.entity';
import { Student } from './student.entity';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';

@Module({
  imports: [TypeOrmModule.forFeature([Student, Lesson, LessonsStudent])],
  controllers: [StudentsController],
  providers: [StudentsService],
})
export class StudentsModule {}
