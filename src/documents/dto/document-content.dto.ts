import { DocumentPDF } from '../entities/document-Pdf';
import { DocumentWeb } from '../entities/document-web';
import { Document } from '../entities/document.entity';

export class DocumentWithContentDto {
  id: string;
  title: string;
  createdAt: Date;
  content: DocumentPDF | DocumentWeb;

  constructor(doc: Document) {
    this.id = doc.id;
    this.title = doc.title;
    this.createdAt = doc.createdAt;
    this.content = doc.content;
  }
}
