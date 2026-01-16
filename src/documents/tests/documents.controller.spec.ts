import { Test, TestingModule } from '@nestjs/testing';
import { DocumentsController } from '../documents.controller';
import { DocumentsService } from '../services/documents.service';
import { DrizzleModule } from 'src/drizzle/drizzle.module';
import { ScraperPageService } from '../services/scraper-page.service';
import { DocumentsPdfService } from '../services/documents-pdf.service';
import { JwtModule } from '@nestjs/jwt';

describe('DocumentsController', () => {
  let controller: DocumentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DocumentsController],
      providers: [DocumentsService, ScraperPageService, DocumentsPdfService],
      imports: [DrizzleModule, JwtModule],
    }).compile();

    controller = module.get<DocumentsController>(DocumentsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
