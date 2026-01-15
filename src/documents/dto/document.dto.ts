import { Document } from '../entities/document.entity';

export class DocumentDto {
  id: string;
  clientId: string;
  title: string;

  constructor(id: string, clientId: string, title: string) {
    this.id = id;
    this.clientId = clientId;
    this.title = title;
  }
}
