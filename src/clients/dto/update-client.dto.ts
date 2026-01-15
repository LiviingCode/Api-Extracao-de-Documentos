import { PartialType } from '@nestjs/mapped-types';
import { CreateClientDto } from './create-client.dto';
import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateClientDto extends PartialType(CreateClientDto) {
  @ApiProperty()
  @IsString()
  @IsOptional()
  email?: string | undefined;
  @ApiProperty()
  @IsString()
  @IsOptional()
  nome?: string | undefined;
}
