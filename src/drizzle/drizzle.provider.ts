import { ConfigService } from '@nestjs/config';
import * as schema from '../db/schema';
import { Pool } from 'pg';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';

export const DrizzleAsyncProvider = 'DrizzleAsyncProvider';

const schemaDB = {
  ...schema,
};

export type DrizzleSchema = typeof schema;

export const drizzleProvider = [
  {
    provide: DrizzleAsyncProvider,
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
      const connectionString = configService.get<string>('DATABASE_URL');
      const pool = new Pool({
        connectionString,
      });

      return drizzle(pool, {
        schema: schemaDB,
      }) as NodePgDatabase<DrizzleSchema>;
    },
  },
];
