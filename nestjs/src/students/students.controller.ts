import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }

  @Get(':id/lessons')
  findLessons(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findLessons(id);
  }

  @Post()
  create(@Body() body: { name: string; email: string }) {
    return this.studentsService.create(body);
  }

  @Post(':id/lessons/:lessonId')
  enroll(
    @Param('id', ParseIntPipe) id: number,
    @Param('lessonId', ParseIntPipe) lessonId: number,
  ) {
    return this.studentsService.enroll(id, lessonId);
  }
}
