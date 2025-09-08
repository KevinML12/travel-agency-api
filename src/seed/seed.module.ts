import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { SeedService } from './seed.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/users.entity';
import { Role } from '../users/role.entity';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([User, Role])],
  providers: [SeedService],
})
export class SeedModule {}
