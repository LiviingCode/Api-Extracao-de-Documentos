import { Module } from '@nestjs/common';
import { DocumentsService } from './services/documents.service';
import { DocumentsController } from './documents.controller';
import { ScraperPageService } from './services/scraper-page.service';
import { DocumentsPdfService } from './services/documents-pdf.service';

@Module({
  controllers: [DocumentsController],
  providers: [DocumentsService, ScraperPageService, DocumentsPdfService],
})
export class DocumentsModule {}
