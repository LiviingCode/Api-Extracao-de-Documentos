import { TokenUser } from 'src/auth/interface/TokenUserInterface';

export interface RequestJWT extends Request {
  user: TokenUser;
}
