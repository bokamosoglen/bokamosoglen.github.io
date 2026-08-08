import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Education, Experience, Skill } from '../../models/content';
import { ContentService } from '../../services/content.service';
import { MetaService } from '../../services/meta.service';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  private readonly content = inject(ContentService);
  private readonly meta = inject(MetaService);
  readonly profile = this.content.profile;
  readonly skills = signal<Skill[]>([]);
  readonly experience = signal<Experience[]>([]);
  readonly education = signal<Education[]>([]);

  async ngOnInit(): Promise<void> {
    this.meta.setPage(
      'About',
      'Learn more about Bokamoso Glen — an experienced full-stack developer and UI/UX engineer based in Witbank, South Africa.',
      '/about',
    );
    const [skills, experience, education] = await Promise.all([
      this.content.getSkills(),
      this.content.getExperience(),
      this.content.getEducation(),
    ]);
    this.skills.set(skills);
    this.experience.set(experience);
    this.education.set(education);
  }
}
