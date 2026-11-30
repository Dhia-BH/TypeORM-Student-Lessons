import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { LessonsService } from './lessons.service';

@Controller('lessons')
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Get()
  findAll() {
    return this.lessonsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.lessonsService.findOne(id);
  }

  @Get(':id/students')
  findStudents(@Param('id', ParseIntPipe) id: number) {
    return this.lessonsService.findStudents(id);
  }

  @Post()
  create(@Body() body: { title: string; date_inscription: string }) {
    return this.lessonsService.create(body);
  }
}
