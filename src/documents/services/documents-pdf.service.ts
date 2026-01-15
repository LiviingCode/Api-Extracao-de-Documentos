import { Injectable } from '@nestjs/common';
import { PDFParse } from 'pdf-parse';

@Injectable()
export class DocumentsPdfService {
  async processPdf(file: Express.Multer.File) {
    const parser = new PDFParse({ data: file.buffer });

    const textResult = await parser.getText();

    const infoResult = await parser.getInfo({ parsePageInfo: true });

    await parser.destroy();

    const documentPDF = {
      fullText: textResult.text,
      pageCount: infoResult.total,
      metadata: {
        Author: (infoResult.info.Author as string) ?? '',
        Language: (infoResult.info.Language as string) ?? '',
      },
      size: file.size,
    };
    return documentPDF;
  }
}
