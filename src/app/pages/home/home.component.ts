import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, Skill } from '../../models/content';
import { ContentService } from '../../services/content.service';
import { MetaService } from '../../services/meta.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private readonly content = inject(ContentService);
  private readonly meta = inject(MetaService);
  readonly profile = this.content.profile;
  readonly projects = signal<Project[]>([]);
  readonly skills = signal<Skill[]>([]);
  readonly featured = signal<Project[]>([]);

  async ngOnInit(): Promise<void> {
    this.meta.setHome();
    const [projects, skills] = await Promise.all([
      this.content.getProjects(),
      this.content.getSkills(),
    ]);
    this.projects.set(projects);
    this.featured.set(projects.filter((p) => p.featured).slice(0, 3));
    this.skills.set(skills.slice(0, 6));
  }
}
