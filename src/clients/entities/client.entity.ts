import { CreateClientDto } from '../dto/create-client.dto';

export class Client {
  id: string;
  nome: string;
  email: string;
  createdAt: Date;
  status: boolean;

  static create(dto: CreateClientDto) {
    const client = new Client();
    client.email = dto.email;
    client.nome = dto.nome;
    client.status = true;
    client.createdAt = new Date();
    return client;
  }
}
