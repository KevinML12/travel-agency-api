import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tour } from './entities/tour.entity';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';

@Injectable()
export class ToursService {
  constructor(@InjectRepository(Tour) private readonly repo: Repository<Tour>) {}

  create(dto: CreateTourDto) {
    const tour = this.repo.create({
      ...dto,
      fecha_inicio: new Date(dto.fecha_inicio),
    });
    return this.repo.save(tour);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: string) {
    const t = await this.repo.findOne({ where: { id } });
    if (!t) throw new NotFoundException('Tour no encontrado');
    return t;
  }

  async update(id: string, dto: UpdateTourDto) {
    const t = await this.findOne(id);
    Object.assign(t, {
      ...dto,
      ...(dto.fecha_inicio ? { fecha_inicio: new Date(dto.fecha_inicio) } : {}),
    });
    return this.repo.save(t);
  }

  async remove(id: string) {
    const t = await this.findOne(id);
    await this.repo.remove(t);
    return { deleted: true };
  }
}
