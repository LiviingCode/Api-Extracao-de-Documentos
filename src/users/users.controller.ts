import { Controller, Get, Post, Body, Patch, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserToken } from 'src/decorator/user.decorator';
import type { TokenUser } from 'src/auth/interface/TokenUserInterface';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  getUser(@UserToken() user: TokenUser) {
    return this.usersService.findOne(user.id);
  }

  @Patch()
  update(@UserToken() user: TokenUser, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(user.id, updateUserDto);
  }

  @Delete()
  remove(@UserToken() user: TokenUser) {
    return this.usersService.remove(user.id);
  }
}
