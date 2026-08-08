import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../models/content';
import { ContentService } from '../../services/content.service';
import { MetaService } from '../../services/meta.service';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements OnInit {
  readonly projects = signal<Project[]>([]);
  readonly filter = signal<string>('All');

  constructor(
    private content: ContentService,
    private meta: MetaService,
  ) {}

  async ngOnInit(): Promise<void> {
    this.meta.setPage(
      'Projects',
      'A selection of products I have designed and built — collaboration tools, e-commerce and DevOps platforms.',
      '/projects',
    );
    this.projects.set(await this.content.getProjects());
  }

  categories(): string[] {
    const set = new Set(this.projects().map((p) => p.category));
    return ['All', ...set];
  }

  visible(): Project[] {
    const f = this.filter();
    return f === 'All' ? this.projects() : this.projects().filter((p) => p.category === f);
  }

  setFilter(cat: string): void {
    this.filter.set(cat);
  }
}
