import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUrl } from 'class-validator';

export class CreateUrlDto {
  @ApiProperty()
  @IsUrl({
    require_protocol: true,
    require_tld: true,
  })
  url: string;
  @ApiProperty()
  @IsString()
  clientId: string;
}
