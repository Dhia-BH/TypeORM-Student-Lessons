import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LessonsStudent } from '../lessons-student/lessons-student.entity';
import { Lesson } from './lesson.entity';
import { LessonsController } from './lessons.controller';
import { LessonsService } from './lessons.service';

@Module({
  imports: [TypeOrmModule.forFeature([Lesson, LessonsStudent])],
  controllers: [LessonsController],
  providers: [LessonsService],
})
export class LessonsModule {}
