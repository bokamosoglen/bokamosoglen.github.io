import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_BASE } from './content.service';
import { Project, Skill, Experience, Education, ContactMessage } from '../models/content';

@Injectable({ providedIn: 'root' })
export class AdminService {
  constructor(private http: HttpClient) {}

  async listProjects(): Promise<Project[]> {
    return firstValueFrom(this.http.get<Project[]>(`${API_BASE}/admin/projects`));
  }

  async saveProject(project: Project): Promise<Project> {
    if (project.id) {
      return firstValueFrom(
        this.http.put<Project>(`${API_BASE}/admin/projects/${project.id}`, project),
      );
    }
    return firstValueFrom(this.http.post<Project>(`${API_BASE}/admin/projects`, project));
  }

  async deleteProject(id: string): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${API_BASE}/admin/projects/${id}`));
  }

  async listSkills(): Promise<Skill[]> {
    return firstValueFrom(this.http.get<Skill[]>(`${API_BASE}/admin/skills`));
  }

  async saveSkill(skill: Skill): Promise<Skill> {
    if (skill.id) {
      return firstValueFrom(this.http.put<Skill>(`${API_BASE}/admin/skills/${skill.id}`, skill));
    }
    return firstValueFrom(this.http.post<Skill>(`${API_BASE}/admin/skills`, skill));
  }

  async deleteSkill(id: string): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${API_BASE}/admin/skills/${id}`));
  }

  async listExperience(): Promise<Experience[]> {
    return firstValueFrom(this.http.get<Experience[]>(`${API_BASE}/admin/experience`));
  }

  async saveExperience(item: Experience): Promise<Experience> {
    if (item.id) {
      return firstValueFrom(
        this.http.put<Experience>(`${API_BASE}/admin/experience/${item.id}`, item),
      );
    }
    return firstValueFrom(this.http.post<Experience>(`${API_BASE}/admin/experience`, item));
  }

  async deleteExperience(id: string): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${API_BASE}/admin/experience/${id}`));
  }

  async listEducation(): Promise<Education[]> {
    return firstValueFrom(this.http.get<Education[]>(`${API_BASE}/admin/education`));
  }

  async saveEducation(item: Education): Promise<Education> {
    if (item.id) {
      return firstValueFrom(
        this.http.put<Education>(`${API_BASE}/admin/education/${item.id}`, item),
      );
    }
    return firstValueFrom(this.http.post<Education>(`${API_BASE}/admin/education`, item));
  }

  async deleteEducation(id: string): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${API_BASE}/admin/education/${id}`));
  }

  async listMessages(): Promise<ContactMessage[]> {
    return firstValueFrom(this.http.get<ContactMessage[]>(`${API_BASE}/admin/messages`));
  }
}
