import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateClientDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nome: string;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  email: string;
}
