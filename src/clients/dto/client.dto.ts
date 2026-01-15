import { Client } from '../entities/client.entity';

export class ClientDto {
  id: string;
  nome: string;
  email: string;
  createdAt: Date;
  status: boolean;
  NumeroDocs?: number;

  constructor(client: Client, numberDoc?: number) {
    this.id = client.id;
    this.nome = client.nome;
    this.email = client.email;
    this.createdAt = client.createdAt;
    this.status = client.status;
    this.NumeroDocs = numberDoc;
  }
}
