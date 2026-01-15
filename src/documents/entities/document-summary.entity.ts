import { Document } from './document.entity';

export class DocumentSummary implements Pick<
  Document,
  'id' | 'title' | 'type'
> {
  id: string;
  title: string;
  type: string;

  constructor(document: Document) {
    this.id = document.id;
    this.title = document.title;
    this.type = document.type;
  }
}
