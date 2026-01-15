import {
  ConflictException,
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {
  DrizzleAsyncProvider,
  DrizzleSchema,
} from 'src/drizzle/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { User } from './entities/user.entity';
import { usersTable } from 'src/db/schema';
import { UserDto } from './dto/user-dto';
import { DrizzleError, eq } from 'drizzle-orm';

@Injectable()
export class UsersService {
  private logger = new Logger(UsersService.name);
  constructor(
    @Inject(DrizzleAsyncProvider)
    private db: NodePgDatabase<DrizzleSchema>,
    private configService: ConfigService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<UserDto> {
    try {
      const passwordEncrypt = await this.encryptPassword(
        createUserDto.password,
      );
      const user = User.createUser(createUserDto, passwordEncrypt);
      const userEntity = await this.db.transaction(async (tx) => {
        const [entity] = await tx.insert(usersTable).values(user).returning();
        return entity;
      });
      return new UserDto(userEntity);
    } catch (err) {
      this.logger.error(err);
      this.logger.debug(typeof err);
      if (err.code === '23505') {
        throw new ConflictException('Este e-mail já está em uso.');
      }
      throw new InternalServerErrorException(
        'Erro ao concluir cadastro do Usuario!',
      );
    }
  }

  async findOne(userId: number): Promise<UserDto> {
    const userEntity = await this.db.query.usersTable.findFirst({
      where: eq(usersTable.id, userId),
    });
    if (!userEntity) throw new NotFoundException('Erro ao localizar usuario!');
    return new UserDto(userEntity);
  }

  async update(userId: number, updateUserDto: UpdateUserDto): Promise<UserDto> {
    const [updatedUser] = await this.db
      .update(usersTable)
      .set(updateUserDto)
      .where(eq(usersTable.id, userId))
      .returning();
    if (!updatedUser) {
      throw new NotFoundException(`Usuário com ID ${userId} não encontrado`);
    }
    return new UserDto(updatedUser);
  }

  async remove(userId: number): Promise<{ deletedId: number }> {
    const [deletedUser] = await this.db
      .delete(usersTable)
      .where(eq(usersTable.id, userId))
      .returning({ deletedId: usersTable.id });

    if (!deletedUser) {
      throw new NotFoundException(`Usuário com ID ${userId} não encontrado`);
    }
    return deletedUser;
  }

  encryptPassword(password: string): Promise<string> {
    const salt = Number(this.configService.get<number>('BCRYPT_SALT'));
    if (!salt) {
      throw Error('Variavel de ambiente não definida!');
    }
    return bcrypt.hash(password, salt);
  }
}
