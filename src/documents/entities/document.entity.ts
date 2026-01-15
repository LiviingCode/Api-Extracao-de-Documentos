import { DocumentPDF } from './document-Pdf';
import { DocumentWeb } from './document-web';

export class Document {
  id: string;
  clientId: string;
  type: string;
  title: string;
  content: DocumentPDF | DocumentWeb;
  createdAt: Date;

  constructor(
    clientId: string,
    type: string,
    title: string,
    content: DocumentPDF | DocumentWeb,
  ) {
    this.clientId = clientId;
    this.type = type;
    this.title = title;
    this.content = content;
  }
}
