import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  name?: string;
  @ApiProperty({
    default: 'gabriel@exemplo.com',
  })
  @IsString()
  @IsOptional()
  email?: string;
  @ApiProperty({
    default: 'password1',
  })
  @IsNotEmpty()
  @IsString()
  password: string;
}
