import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { User } from '../users/users.entity';

@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}

  async register(input: { nombre: string; email: string; password: string; roles?: string[] }) {
    const existing = await this.users.findByEmail(input.email);
    if (existing) throw new UnauthorizedException('Email ya registrado');
    const user = await this.users.createUser(input.nombre, input.email, input.password, input.roles ?? []);
    return this.toSafe(user);
  }

  async validateUser(email: string, password: string) {
    const user = await this.users.validateUser(email, password);
    if (!user) throw new UnauthorizedException('Credenciales inválidas');
    return user;
  }

  async login(user: User) {
    const payload = { sub: user.id, email: user.email, roles: user.roles.map(r => r.name) };
    return { access_token: await this.jwt.signAsync(payload) };
  }

  toSafe(user: User) {
    const { password, ...rest } = user as any;
    return rest;
  }
}
