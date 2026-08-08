import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { AuthService } from '../../../services/auth.service';
import { Project, Skill, Experience, Education, ContactMessage } from '../../../models/content';

type Tab = 'projects' | 'skills' | 'experience' | 'education' | 'messages';

const ROLE_TABS: Record<string, Tab[]> = {
  ADMIN: ['projects', 'skills', 'experience', 'education', 'messages'],
  EDITOR: ['projects', 'skills', 'experience', 'education'],
  VIEWER: ['projects', 'skills', 'experience', 'education'],
};

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  readonly tab = signal<Tab>('projects');

  get role() {
    return this.auth.role();
  }

  readonly projects = signal<Project[]>([]);
  readonly skills = signal<Skill[]>([]);
  readonly experience = signal<Experience[]>([]);
  readonly education = signal<Education[]>([]);
  readonly messages = signal<ContactMessage[]>([]);
  readonly notice = signal('');

  readonly editingProject = signal<Project | null>(null);
  readonly editingSkill = signal<Skill | null>(null);
  readonly editingExperience = signal<Experience | null>(null);
  readonly editingEducation = signal<Education | null>(null);

  readonly newProject = signal<Project>(this.blankProject());

  constructor(
    private admin: AdminService,
    private auth: AuthService,
    private router: Router,
  ) {}

  async ngOnInit(): Promise<void> {
    await this.reload();
  }

  get canWrite(): boolean {
    return this.auth.hasRole('ADMIN', 'EDITOR');
  }

  get canDelete(): boolean {
    return this.auth.hasRole('ADMIN');
  }

  get canViewMessages(): boolean {
    return this.auth.hasRole('ADMIN');
  }

  private blankProject(): Project {
    return {
      id: '',
      title: '',
      slug: '',
      tagline: '',
      description: '',
      category: '',
      tech: [],
      color: '#4ade80',
      links: {},
      featured: false,
      published: true,
    };
  }

  async reload(): Promise<void> {
    const [projects, skills, experience, education, messages] = await Promise.all([
      this.admin.listProjects(),
      this.admin.listSkills(),
      this.admin.listExperience(),
      this.admin.listEducation(),
      this.canViewMessages ? this.admin.listMessages().catch(() => []) : Promise.resolve([]),
    ]);
    this.projects.set(projects);
    this.skills.set(skills);
    this.experience.set(experience);
    this.education.set(education);
    this.messages.set(messages);
  }

  setTab(t: Tab): void {
    const allowed = ROLE_TABS[this.role ?? 'VIEWER'] ?? [];
    if (allowed.includes(t)) {
      this.tab.set(t);
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin']);
  }

  splitTech(value: string): string[] {
    return value.split(',').map((s) => s.trim()).filter(Boolean);
  }

  joinTech(tech: string[]): string {
    return (tech ?? []).join(', ');
  }

  async saveProject(): Promise<void> {
    const p = this.newProject();
    if (!p.title || !p.slug) return;
    await this.admin.saveProject(p);
    this.newProject.set(this.blankProject());
    this.notice.set('Project saved.');
    await this.reload();
  }

  async deleteProject(id: string): Promise<void> {
    if (!this.canDelete) return;
    await this.admin.deleteProject(id);
    await this.reload();
  }

  async toggleFeatured(p: Project): Promise<void> {
    if (!this.canWrite) return;
    await this.admin.saveProject({ ...p, featured: !p.featured });
    await this.reload();
  }

  async deleteSkill(id: string): Promise<void> {
    if (!this.canDelete) return;
    await this.admin.deleteSkill(id);
    await this.reload();
  }

  async deleteExperience(id: string): Promise<void> {
    if (!this.canDelete) return;
    await this.admin.deleteExperience(id);
    await this.reload();
  }

  async deleteEducation(id: string): Promise<void> {
    if (!this.canDelete) return;
    await this.admin.deleteEducation(id);
    await this.reload();
  }
}
