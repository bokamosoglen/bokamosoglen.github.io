import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContentService } from '../../services/content.service';
import { MetaService } from '../../services/meta.service';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent implements OnInit {
  private readonly content = inject(ContentService);
  private readonly meta = inject(MetaService);
  readonly profile = this.content.profile;
  readonly name = signal('');
  readonly email = signal('');
  readonly subject = signal('');
  readonly message = signal('');
  readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  ngOnInit(): void {
    this.meta.setPage(
      'Contact',
      'Get in touch with Bokamoso Glen about a project, role or collaboration.',
      '/contact',
    );
  }

  async submit(): Promise<void> {
    if (!this.name() || !this.email() || !this.message()) return;
    this.status.set('sending');
    try {
      await this.content.submitContact({
        name: this.name(),
        email: this.email(),
        subject: this.subject() || 'New message',
        message: this.message(),
      });
      this.status.set('sent');
    } catch {
      this.status.set('error');
    }
  }
}
