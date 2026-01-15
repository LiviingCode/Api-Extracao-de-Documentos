import { CreateUserDto } from '../dto/create-user.dto';

export class User {
  id: number;
  name: string;
  password: string;
  email: string;

  static createUser(dto: CreateUserDto, password: string) {
    const user = new User();
    user.email = dto.email;
    user.name = dto.name;
    user.password = password;

    return user;
  }
}
