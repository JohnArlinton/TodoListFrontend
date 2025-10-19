import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="message || messages?.length" class="error-container" [attr.data-testid]="testId">
      <div *ngIf="message" class="error-message">
        {{ message }}
      </div>
      <div *ngIf="messages?.length" class="error-list">
        <div *ngFor="let msg of messages" class="error-message">
          {{ msg }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .error-container {
      margin-top: 0.5rem;
    }

    .error-message {
      color: #ef4444;
      font-size: 0.875rem;
      margin-bottom: 0.25rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .error-message:before {
      content: '⚠';
      font-size: 1rem;
    }

    .error-list {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
  `]
})
export class ErrorMessage {
  @Input() message: string = '';
  @Input() messages: string[] = [];
  @Input() testId?: string;
}