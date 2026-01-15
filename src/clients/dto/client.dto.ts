import { IsDate, IsString } from 'class-validator';
import { Client } from '../entities/client.entity';

export class ClientDto {
  @IsString()
  nome: string;
  @IsString()
  email: string;
  @IsDate()
  createdAt: Date;

  constructor(client: Client) {
    this.nome = client.nome;
    this.email = client.email;
    this.createdAt = client.createdAt;
  }
}
