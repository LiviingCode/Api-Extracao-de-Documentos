import { IsDate, IsString } from 'class-validator';
import { Client } from '../entities/client.entity';
import { ApiProperty } from '@nestjs/swagger';

export class ClientDto {
  @ApiProperty()
  @IsString()
  nome: string;
  @ApiProperty()
  @IsString()
  email: string;
  @ApiProperty()
  @IsDate()
  createdAt: Date;

  constructor(client: Client) {
    this.nome = client.nome;
    this.email = client.email;
    this.createdAt = client.createdAt;
  }
}
