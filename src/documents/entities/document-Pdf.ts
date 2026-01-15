export class DocumentPDF {
  fullText: string;
  pageCount: number;
  metadata: MetaDataPdf;
  size: number;
}

class MetaDataPdf {
  Author: string;
  Language: string;
}
