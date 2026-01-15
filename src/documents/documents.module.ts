import { Module } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { DocumentsController } from './documents.controller';
import { ScraperPageService } from './scraper-page.service';
import { DocumentsPdfService } from './documents-pdf.service';

@Module({
  controllers: [DocumentsController],
  providers: [DocumentsService, ScraperPageService, DocumentsPdfService],
})
export class DocumentsModule {}
