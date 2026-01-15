import { DocumentSummary } from 'src/documents/entities/document-summary.entity';

export class ClientsWithDocsDto {
  id: string;
  nome: string;
  email: string;
  createdAt: Date;
  documents: DocumentSummary[];
}
