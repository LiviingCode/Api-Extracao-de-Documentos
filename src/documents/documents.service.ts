import {
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { CreateUrlDto } from './dto/create-url.dto';
import {
  DrizzleAsyncProvider,
  DrizzleSchema,
} from 'src/drizzle/drizzle.provider';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { clientTable, documentsTable } from 'src/db/schema';
import { and, eq } from 'drizzle-orm';
import { ScraperPageService } from './scraper-page.service';
import { Document } from './entities/document.entity';
import { DocumentDto } from './dto/document.dto';
import { DocumentsPdfService } from './documents-pdf.service';
import { DrizzleQueryError } from 'drizzle-orm';

@Injectable()
export class DocumentsService {
  private logger = new Logger(DocumentsService.name);
  constructor(
    @Inject(DrizzleAsyncProvider)
    private db: NodePgDatabase<DrizzleSchema>,
    private scraper: ScraperPageService,
    private pdfService: DocumentsPdfService,
  ) {}

  async createWebDocument(dto: CreateUrlDto) {
    try {
      const pageData = await this.scraper.scrapePage(dto.url);
      const entityDocument = await this.db.transaction(async (tx) => {
        const client = await tx.query.clientTable.findFirst({
          where: and(
            eq(clientTable.id, dto.clientId),
            eq(clientTable.status, true),
          ),
        });
        if (!client)
          throw Error('Cliente não encontrado para inclusão da pagina!');
        const document = new Document(
          client.id,
          'webPage',
          pageData.title,
          pageData,
        );
        const [entity] = await tx
          .insert(documentsTable)
          .values(document)
          .returning();
        return entity;
      });
      return new DocumentDto(
        entityDocument.id,
        entityDocument.clientId,
        entityDocument.title,
      );
    } catch (err) {
      this.logger.error(err);
      if (err instanceof DrizzleQueryError) {
        throw new InternalServerErrorException(
          `Erro no banco de dados: ${err.cause?.message}`,
        );
      }
      throw new InternalServerErrorException(
        err?.message || 'Erro interno no servidor',
      );
    }
  }

  async createPdfDocument(file: Express.Multer.File, clientId: string) {
    try {
      const pdf = await this.pdfService.processPdf(file);
      const entityDocument = await this.db.transaction(async (tx) => {
        const client = await tx.query.clientTable.findFirst({
          where: and(
            eq(clientTable.id, clientId),
            eq(clientTable.status, true),
          ),
        });
        if (!client)
          throw Error('Cliente não encontrado para inclusão da pagina!');
        const document = new Document(
          client.id,
          'webPage',
          file.originalname,
          pdf,
        );
        const [entity] = await tx
          .insert(documentsTable)
          .values(document)
          .returning();
        return entity;
      });
      return new DocumentDto(
        entityDocument.id,
        entityDocument.clientId,
        entityDocument.title,
      );
    } catch (err) {
      this.logger.error(err);
      if (err instanceof DrizzleQueryError) {
        throw new InternalServerErrorException(
          `Erro no banco de dados: ${err.cause?.message}`,
        );
      }
      throw new InternalServerErrorException(
        err?.message || 'Erro interno no servidor',
      );
    }
  }

  async getDocumentClient(clientId: string) {
    return await this.db.query.documentsTable.findMany({
      where: eq(documentsTable.clientId, clientId),
    });
  }
}
