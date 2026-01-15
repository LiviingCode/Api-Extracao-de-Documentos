import {
  Body,
  Controller,
  FileTypeValidator,
  Get,
  Param,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { DocumentsService } from './services/documents.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { CreateUrlDto } from './dto/create-url.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('documents')
@UseGuards(AuthGuard)
@ApiBearerAuth()
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post('upload/web')
  async createWebDocument(@Body() dto: CreateUrlDto) {
    return await this.documentsService.createWebDocument(dto);
  }

  @Post('upload/pdf/:clientId')
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Upload de documento PDF' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Arquivo PDF para upload',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  async createPdfDocument(
    @UploadedFile(
      new ParseFilePipe({
        fileIsRequired: true,
        validators: [new FileTypeValidator({ fileType: 'application/pdf' })],
      }),
    )
    file: Express.Multer.File,
    @Param('clientId') clientId: string,
  ) {
    return await this.documentsService.createPdfDocument(file, clientId);
  }

  @Get('/client/:clientId')
  async getDocumentsByClient(@Param('clientId') clientId: string) {
    return await this.documentsService.getDocumentsClient(clientId);
  }
}
