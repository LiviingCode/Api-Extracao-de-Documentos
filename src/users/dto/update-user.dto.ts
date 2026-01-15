import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({
    default: 'UsuarioTeste',
    type: 'string',
  })
  @IsString()
  @IsOptional()
  email?: string | undefined;
  @ApiProperty({
    default: 'UsuarioTeste',
    type: 'string',
  })
  @IsString()
  @IsOptional()
  name?: string | undefined;
}
