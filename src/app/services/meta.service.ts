import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const SITE = 'https://bokamosoglen.github.io';

@Injectable({ providedIn: 'root' })
export class MetaService {
  constructor(
    private title: Title,
    private meta: Meta,
  ) {}

  setPage(title: string, description: string, path = '', type = 'website'): void {
    this.title.setTitle(`${title} | Bokamoso Glen`);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: `${title} | Bokamoso Glen` });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: `${SITE}${path}` });
    this.meta.updateTag({ property: 'og:type', content: type });
  }

  setHome(): void {
    this.setPage(
      'Bokamoso Glen — Full-Stack Developer & UI/UX Engineer',
      'Experienced full-stack developer and UI/UX engineer building production-grade digital products.',
      '/',
    );
  }
}
