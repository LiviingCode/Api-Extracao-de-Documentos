import { PartialType } from '@nestjs/mapped-types';
import { CreateClientDto } from './create-client.dto';
import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateClientDto extends PartialType(CreateClientDto) {
  @ApiProperty({
    default: 'ClienteTeste',
    type: 'string',
  })
  @IsString()
  @IsOptional()
  email?: string | undefined;
  @ApiProperty({
    default: 'ClienteTeste',
    type: 'string',
  })
  @IsString()
  @IsOptional()
  nome?: string | undefined;
}
