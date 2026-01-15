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
import { clientTable, documentsTable } from 'src/db/schema';
import { eq, sql } from 'drizzle-orm';
import { ClientsWithDocsDto } from './dto/clients-doc.dto';

@Injectable()
export class ClientsService {
  private logger = new Logger(ClientsService.name);
  constructor(
    @Inject(DrizzleAsyncProvider)
    private db: NodePgDatabase<DrizzleSchema>,
  ) {}

  async create(createClientDto: CreateClientDto): Promise<ClientDto> {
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

  async findAll(): Promise<ClientDto[]> {
    const clients = await this.db
      .select({
        id: clientTable.id,
        nome: clientTable.nome,
        email: clientTable.email,
        createdAt: clientTable.createdAt,
        status: clientTable.status,
        NumeroDocs: sql<number>`cast(count(${documentsTable.id}) as integer)`,
      })
      .from(clientTable)
      .leftJoin(documentsTable, eq(documentsTable.clientId, clientTable.id))
      .groupBy(clientTable.id);
    return clients;
  }

  async findOne(clientId: string): Promise<ClientsWithDocsDto> {
    const client = await this.db.query.clientTable.findFirst({
      where: eq(clientTable.id, clientId),
      with: {
        documents: {
          columns: {
            id: true,
            title: true,
            type: true,
          },
        },
      },
    });
    if (!client) throw new NotFoundException('Cliente não encontrado!');
    return client;
  }

  async update(
    clientId: string,
    updateClientDto: UpdateClientDto,
  ): Promise<ClientDto> {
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

  async remove(clientId: string): Promise<ClientDto> {
    const [deletedClient] = await this.db
      .update(clientTable)
      .set({ status: false })
      .where(eq(clientTable.id, clientId))
      .returning();

    if (!deletedClient) {
      throw new NotFoundException(`Usuário com ID ${clientId} não encontrado`);
    }
    return new ClientDto(deletedClient);
  }
}
