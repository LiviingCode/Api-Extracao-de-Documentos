import { Test, TestingModule } from '@nestjs/testing';
import { DocumentsPdfService } from '../services/documents-pdf.service';
import { DocumentsService } from '../services/documents.service';
import { DrizzleModule } from 'src/drizzle/drizzle.module';
import { ScraperPageService } from '../services/scraper-page.service';

describe('DocumentsPdfService', () => {
  let service: DocumentsPdfService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DocumentsService, ScraperPageService, DocumentsPdfService],
      imports: [DrizzleModule],
    }).compile();

    service = module.get<DocumentsPdfService>(DocumentsPdfService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
