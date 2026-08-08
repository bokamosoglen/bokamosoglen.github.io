import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Project, Skill, Experience, Education } from '../models/content';
import {
  LOCAL_PROJECTS,
  LOCAL_SKILLS,
  LOCAL_EXPERIENCE,
  LOCAL_EDUCATION,
  PROFILE,
} from '../data/content.data';

export const API_BASE = 'http://localhost:8081/api';

interface Cached<T> {
  data: T;
  at: number;
}

@Injectable({ providedIn: 'root' })
export class ContentService {
  private projectsCache?: Cached<Project[]>;
  private skillsCache?: Cached<Skill[]>;
  private experienceCache?: Cached<Experience[]>;
  private educationCache?: Cached<Education[]>;
  private readonly ttl = 10 * 60 * 1000;

  constructor(private http: HttpClient) {}

  get profile() {
    return PROFILE;
  }

  private isFresh(cache?: Cached<unknown>): boolean {
    return !!cache && Date.now() - cache.at < this.ttl;
  }

  async getProjects(): Promise<Project[]> {
    if (this.isFresh(this.projectsCache)) return this.projectsCache!.data;
    try {
      const data = await firstValueFrom(
        this.http.get<Project[]>(`${API_BASE}/projects`, { params: { published: 'true' } }).pipe(
          map((items) => items ?? []),
        ),
      );
      if (data.length) {
        this.projectsCache = { data, at: Date.now() };
        return data;
      }
      return LOCAL_PROJECTS;
    } catch (e) {
      if ((e as HttpErrorResponse).status === 0) {
        this.projectsCache = { data: LOCAL_PROJECTS, at: Date.now() };
      }
      return LOCAL_PROJECTS;
    }
  }

  async getProject(slug: string): Promise<Project | undefined> {
    const projects = await this.getProjects();
    return projects.find((p) => p.slug === slug || p.id === slug);
  }

  async getSkills(): Promise<Skill[]> {
    if (this.isFresh(this.skillsCache)) return this.skillsCache!.data;
    try {
      const data = await firstValueFrom(
        this.http.get<Skill[]>(`${API_BASE}/skills`).pipe(map((items) => items ?? [])),
      );
      if (data.length) {
        this.skillsCache = { data, at: Date.now() };
        return data;
      }
      return LOCAL_SKILLS;
    } catch {
      this.skillsCache = { data: LOCAL_SKILLS, at: Date.now() };
      return LOCAL_SKILLS;
    }
  }

  async getExperience(): Promise<Experience[]> {
    if (this.isFresh(this.experienceCache)) return this.experienceCache!.data;
    try {
      const data = await firstValueFrom(
        this.http.get<Experience[]>(`${API_BASE}/experience`).pipe(map((items) => items ?? [])),
      );
      if (data.length) {
        this.experienceCache = { data, at: Date.now() };
        return data;
      }
      return LOCAL_EXPERIENCE;
    } catch {
      this.experienceCache = { data: LOCAL_EXPERIENCE, at: Date.now() };
      return LOCAL_EXPERIENCE;
    }
  }

  async getEducation(): Promise<Education[]> {
    if (this.isFresh(this.educationCache)) return this.educationCache!.data;
    try {
      const data = await firstValueFrom(
        this.http.get<Education[]>(`${API_BASE}/education`).pipe(map((items) => items ?? [])),
      );
      if (data.length) {
        this.educationCache = { data, at: Date.now() };
        return data;
      }
      return LOCAL_EDUCATION;
    } catch {
      this.educationCache = { data: LOCAL_EDUCATION, at: Date.now() };
      return LOCAL_EDUCATION;
    }
  }

  async submitContact(payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<void> {
    await firstValueFrom(this.http.post(`${API_BASE}/contact`, payload).pipe(catchError(() => of(null))));
  }
}
