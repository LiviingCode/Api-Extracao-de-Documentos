import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { CreateUserDto } from './../src/users/dto/create-user.dto';
import { UserDto } from 'src/users/dto/user-dto';
import { App } from 'supertest/types';
import { drizzle } from 'drizzle-orm/singlestore';
import {
  DrizzleAsyncProvider,
  drizzleProvider,
} from 'src/drizzle/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';

describe('UsersController (e2e)', () => {
  let app: INestApplication<App>;

  jest.setTimeout(30000);

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();
  });

  afterAll(async () => {
    const db = app.get<NodePgDatabase>(DrizzleAsyncProvider);
    await app.close();
  });

  describe('/users (POST)', () => {
    it('should create a new user successfully', async () => {
      const createUserDto: CreateUserDto = {
        name: 'Test User',
        email: `test-${Date.now()}@example.com`,
        password: 'Test@123',
      };

      const { body, status } = await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto);
      const data = body as UserDto;
      expect(status).toBe(201);
      expect(data.email).toBe(createUserDto.email);
      expect(data).not.toHaveProperty('password');
    });

    it('should return 400 when required fields are missing', async () => {
      const createUserDto = {
        name: 'Test User',
      };

      const response = await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto);

      expect(response.status).toBe(400);
    });

    it('should return 409 when email already exists', async () => {
      const email = `duplicate-${Date.now()}@example.com`;
      const createUserDto: CreateUserDto = {
        name: 'Test User',
        email: email,
        password: 'Test@123',
      };

      await request(app.getHttpServer()).post('/users').send(createUserDto);

      const response = await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto);

      expect(response.status).toBe(409);
    });
  });
});
