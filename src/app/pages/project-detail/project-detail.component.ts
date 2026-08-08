import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Project } from '../../models/content';
import { ContentService } from '../../services/content.service';
import { MetaService } from '../../services/meta.service';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent implements OnInit {
  readonly project = signal<Project | undefined>(undefined);
  readonly loaded = signal(false);

  constructor(
    private route: ActivatedRoute,
    private content: ContentService,
    private meta: MetaService,
  ) {}

  async ngOnInit(): Promise<void> {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (!slug) return;
    const project = await this.content.getProject(slug);
    this.project.set(project);
    this.loaded.set(true);
    if (project) {
      this.meta.setPage(
        project.title,
        project.description,
        `/projects/${project.slug}`,
        'article',
      );
    }
  }
}
