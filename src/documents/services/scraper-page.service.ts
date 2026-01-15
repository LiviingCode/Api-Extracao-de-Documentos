import { Injectable } from '@nestjs/common';
import * as cheerio from 'cheerio';

@Injectable()
export class ScraperPageService {
  async scrapePage(url: string) {
    try {
      const $ = await cheerio.fromURL(url);

      const pageData = {
        url: url,
        html: this.extractBodyHtml($),
        title:
          $('title').text() ||
          $('meta[property="og:title"]').attr('content') ||
          $('h1').first().text(),
        description:
          $('meta[name="description"]').attr('content') ||
          $('meta[property="og:description"]').attr('content') ||
          '',
        h1: $('body').children('h1').text().trim(),
        images: this.extractImages($, url),
        links: this.extractLinks($),
      };
      return pageData;
    } catch (error) {
      throw new Error(`Erro ao acessar a URL: ${error.message}`);
    }
  }

  private extractImages($: cheerio.CheerioAPI, baseUrl: string): string[] {
    const images: string[] = [];

    $('body')
      .children('img')
      .each((index, element) => {
        let src = $(element).attr('src');

        if (src) {
          if (!src.startsWith('http')) {
            src = new URL(src, baseUrl).href;
          }
          images.push(src);
        }
      });

    return [...new Set(images)];
  }

  private extractLinks($: cheerio.CheerioAPI): string[] {
    const links: string[] = [];
    $('body')
      .children('a')
      .each((i, el) => {
        const href = $(el).attr('href');
        if (href && href.startsWith('http')) {
          links.push(href);
        }
      });
    return [...new Set(links)];
  }

  private extractBodyHtml($: cheerio.CheerioAPI): string {
    return $('body').html() || '';
  }
}
