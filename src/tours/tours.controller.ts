import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ToursService } from './tours.service';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseAbility, Actions, AccessGuard } from 'nest-casl';
import { Tour } from './entities/tour.entity';

@Controller('tours')
@UseGuards(JwtAuthGuard)
export class ToursController {
  constructor(private readonly toursService: ToursService) {}

  @UseGuards(AccessGuard)
  @UseAbility(Actions.create, Tour)
  @Post()
  create(@Body() dto: CreateTourDto) {
    return this.toursService.create(dto);
  }

  @UseGuards(AccessGuard)
  @UseAbility(Actions.read, Tour)
  @Get()
  findAll() {
    return this.toursService.findAll();
  }

  @UseGuards(AccessGuard)
  @UseAbility(Actions.update, Tour)
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTourDto) {
    return this.toursService.update(id, dto);
  }

  @UseGuards(AccessGuard)
  @UseAbility(Actions.delete, Tour)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.toursService.remove(id);
  }
}
