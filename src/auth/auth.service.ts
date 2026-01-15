import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import {
  DrizzleAsyncProvider,
  DrizzleSchema,
} from 'src/drizzle/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as bcrypt from 'bcrypt';
import { usersTable } from 'src/db/schema';
import { eq } from 'drizzle-orm';
import { User } from 'src/users/entities/user.entity';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @Inject(DrizzleAsyncProvider)
    private db: NodePgDatabase<DrizzleSchema>,
    private jwtService: JwtService,
  ) {}

  async login(dto: LoginDto): Promise<{ acess_token: string }> {
    const filter = dto.email
      ? eq(usersTable.email, dto.email)
      : eq(usersTable.name, dto.name!);
    const user: User | undefined = await this.db.query.usersTable.findFirst({
      where: filter,
    });
    if (!user) {
      throw new BadRequestException('Usuario não encontrado!');
    }
    const validatePassword = await bcrypt.compare(dto.password, user.password);
    if (!validatePassword) {
      throw new BadRequestException('Senha incorreta!');
    }

    const payload = {
      id: user.id,
    };
    const token = await this.jwtService.signAsync(payload);
    return {
      acess_token: token,
    };
  }
}
