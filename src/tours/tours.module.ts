import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ToursService } from './tours.service';
import { ToursController } from './tours.controller';
import { Tour } from './entities/tour.entity';
import { CaslModule } from 'nest-casl';
import { permissions } from './tours.permissions';

@Module({
  imports: [
    TypeOrmModule.forFeature([Tour]),
    CaslModule.forFeature({ permissions }),
  ],
  controllers: [ToursController],
  providers: [ToursService],
})
export class ToursModule {}
