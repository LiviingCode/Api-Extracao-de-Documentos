import { Test, TestingModule } from '@nestjs/testing';
import { DocumentsPdfService } from '../services/documents-pdf.service';

describe('DocumentsPdfService', () => {
  let service: DocumentsPdfService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DocumentsPdfService],
    }).compile();

    service = module.get<DocumentsPdfService>(DocumentsPdfService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
