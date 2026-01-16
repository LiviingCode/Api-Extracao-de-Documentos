import { Test, TestingModule } from '@nestjs/testing';
import { ClientsService } from '../clients.service';
import { DrizzleModule } from 'src/drizzle/drizzle.module';

describe('ClientsService', () => {
  let service: ClientsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClientsService],
      imports: [DrizzleModule],
    }).compile();

    service = module.get<ClientsService>(ClientsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
