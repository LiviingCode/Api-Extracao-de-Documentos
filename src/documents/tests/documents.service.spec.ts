import { Test, TestingModule } from '@nestjs/testing';
import { DocumentsService } from '../services/documents.service';
import { DrizzleModule } from 'src/drizzle/drizzle.module';
import { ScraperPageService } from '../services/scraper-page.service';
import { DocumentsPdfService } from '../services/documents-pdf.service';

describe('DocumentsService', () => {
  let service: DocumentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DocumentsService, ScraperPageService, DocumentsPdfService],
      imports: [DrizzleModule],
    }).compile();

    service = module.get<DocumentsService>(DocumentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
