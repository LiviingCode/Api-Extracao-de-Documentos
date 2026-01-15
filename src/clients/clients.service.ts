import {
  ConflictException,
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import {
  DrizzleAsyncProvider,
  DrizzleSchema,
} from 'src/drizzle/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Client } from './entities/client.entity';
import { ClientDto } from './dto/client.dto';
import { clientTable } from 'src/db/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class ClientsService {
  private logger = new Logger(ClientsService.name);
  constructor(
    @Inject(DrizzleAsyncProvider)
    private db: NodePgDatabase<DrizzleSchema>,
  ) {}

  async create(createClientDto: CreateClientDto) {
    try {
      const client = Client.create(createClientDto);
      const userEntity = await this.db.transaction(async (tx) => {
        const [entity] = await tx
          .insert(clientTable)
          .values(client)
          .returning();
        return entity;
      });
      return new ClientDto(userEntity);
    } catch (err) {
      this.logger.error(err);
      if (err.cause.code === '23505') {
        throw new ConflictException('Este e-mail já está em uso.');
      }
      throw new InternalServerErrorException(
        'Erro ao concluir cadastro do Usuario!',
      );
    }
  }

  findAll() {
    return `This action returns all clients`;
  }

  findOne(id: number) {
    return `This action returns a #${id} client`;
  }

  async update(clientId: string, updateClientDto: UpdateClientDto) {
    const [clientUpdate] = await this.db
      .update(clientTable)
      .set(updateClientDto)
      .where(eq(clientTable.id, clientId))
      .returning();
    if (!clientUpdate) {
      throw new NotFoundException(`Cliente com ID ${clientId} não encontrado`);
    }
    return new ClientDto(clientUpdate);
  }

  async remove(clientId: string) {
    const [deletedClient] = await this.db
      .delete(clientTable)
      .where(eq(clientTable.id, clientId))
      .returning({ deletedId: clientTable.id });

    if (!deletedClient) {
      throw new NotFoundException(`Usuário com ID ${clientId} não encontrado`);
    }
    return deletedClient;
  }
}
