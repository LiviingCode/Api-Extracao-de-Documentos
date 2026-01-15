export class Document {
  id: string;
  clientId: string;
  type: string;
  title: string;
  content: object;
  createdAt: Date;

  constructor(clientId: string, type: string, title: string, content: object) {
    this.clientId = clientId;
    this.type = type;
    this.title = title;
    this.content = content;
  }
}
