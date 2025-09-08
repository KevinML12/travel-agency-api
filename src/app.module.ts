import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ToursModule } from './tours/tours.module';
import { User } from './users/users.entity';
import { Role } from './users/role.entity';
import { Tour } from './tours/entities/tour.entity';
import { SeedModule } from './seed/seed.module';
import { CaslModule } from 'nest-casl';
import { Roles } from './common/app.roles';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: process.env.DB_HOST,
        port: +process.env.DB_PORT!,
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        entities: [User, Role, Tour],
        synchronize: true, // DEV: ok. En prod: migraciones.
      }),
    }),
    // nest-casl: rol superuser y de dónde toma el usuario en la request
    CaslModule.forRoot<Roles>({
      superuserRole: Roles.admin,
      getUserFromRequest: (req) => req.user, // lo pone JwtAuthGuard
    }),
    UsersModule,
    AuthModule,
    ToursModule,
    SeedModule,
  ],
})
export class AppModule {}
