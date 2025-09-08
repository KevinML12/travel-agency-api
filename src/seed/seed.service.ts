import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/users.entity';
import { Role } from '../users/role.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly log = new Logger(SeedService.name);

  constructor(
    private readonly users: UsersService,
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    // Asegura roles base
    await this.users.ensureRolesExist(['admin', 'editor']);

    // ¿Existe algún usuario con rol 'admin'?
    const anyAdmin = await this.usersRepo
      .createQueryBuilder('u')
      .leftJoinAndSelect('u.roles', 'r')
      .where('r.name = :name', { name: 'admin' })
      .getOne();

    if (!anyAdmin) {
      const nombre = process.env.ADMIN_NAME || 'Admin';
      const email = process.env.ADMIN_EMAIL || 'admin@local';
      const pass = process.env.ADMIN_PASSWORD || 'admin123';
      await this.users.createUser(nombre, email, pass, ['admin']);
      this.log.warn(`Seeder: admin creado -> ${email} / (contraseña por defecto)`);
    } else {
      this.log.log('Seeder: ya existe un admin, no se crea otro.');
    }
  }
}
