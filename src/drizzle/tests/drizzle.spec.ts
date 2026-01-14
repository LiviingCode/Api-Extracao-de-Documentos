import { Test, TestingModule } from '@nestjs/testing';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import {
  DrizzleAsyncProvider,
  drizzleProvider,
  DrizzleSchema,
} from '../drizzle.provider';
import { ConfigService } from '@nestjs/config';

describe('Drizzle Provider (Integration)', () => {
  let provider: NodePgDatabase<DrizzleSchema>;
  let module: TestingModule;
  beforeEach(async () => {
    module = await Test.createTestingModule({
      providers: [
        ...drizzleProvider,
        {
          provide: ConfigService,
          useValue: {
            get: jest
              .fn()
              .mockReturnValue('postgres://user:pass@localhost:5432/db'),
          },
        },
      ],
    }).compile();

    provider = module.get<NodePgDatabase<DrizzleSchema>>(DrizzleAsyncProvider);
  });

  afterEach(async () => {
    await module.close();
  });

  it('should return a drizzle connection', () => {
    expect(provider).toBeDefined();
    expect(provider.query.usersTable).toBeDefined();
  });
});
