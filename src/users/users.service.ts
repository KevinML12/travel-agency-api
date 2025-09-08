import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './users.entity';
import { Role } from './role.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
    @InjectRepository(Role) private readonly rolesRepo: Repository<Role>,
  ) {}

  findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }

  async ensureRolesExist(names: string[]) {
    const existing = await this.rolesRepo.find({ where: { name: In(names) } });
    const missing = names.filter(n => !existing.find(e => e.name === n));
    if (missing.length) {
      await this.rolesRepo.save(missing.map(name => this.rolesRepo.create({ name })));
    }
    return this.rolesRepo.find({ where: { name: In(names) } });
  }

  async createUser(nombre: string, email: string, rawPassword: string, roleNames: string[] = []) {
    const roles = roleNames.length ? await this.ensureRolesExist(roleNames) : [];
    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash(rawPassword, salt);
    const user = this.usersRepo.create({ nombre, email, password, roles });
    return this.usersRepo.save(user);
  }

  async validateUser(email: string, rawPassword: string) {
    const user = await this.findByEmail(email);
    if (!user) return null;
    const ok = await bcrypt.compare(rawPassword, user.password);
    if (!ok) return null;
    return user;
  }
}
