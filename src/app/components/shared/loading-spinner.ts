import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type SpinnerSize = 'small' | 'medium' | 'large';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="containerClasses" [attr.data-testid]="testId">
      <div [class]="spinnerClasses"></div>
      <div *ngIf="message" class="loading-message">{{ message }}</div>
    </div>
  `,
  styles: [`
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }

    .loading-container.centered {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 1000;
    }

    .loading-container.inline {
      display: inline-flex;
      flex-direction: row;
      gap: 0.5rem;
    }

    .spinner {
      border: 2px solid #f3f4f6;
      border-top: 2px solid #3b82f6;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    .spinner-small {
      width: 1rem;
      height: 1rem;
    }

    .spinner-medium {
      width: 2rem;
      height: 2rem;
    }

    .spinner-large {
      width: 3rem;
      height: 3rem;
    }

    .loading-message {
      color: #6b7280;
      font-size: 0.875rem;
      text-align: center;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `]
})
export class LoadingSpinner {
  @Input() size: SpinnerSize = 'medium';
  @Input() message: string = '';
  @Input() centered: boolean = false;
  @Input() inline: boolean = false;
  @Input() testId?: string;

  get containerClasses(): string {
    const classes = ['loading-container'];
    
    if (this.centered) {
      classes.push('centered');
    }
    
    if (this.inline) {
      classes.push('inline');
    }
    
    return classes.join(' ');
  }

  get spinnerClasses(): string {
    return `spinner spinner-${this.size}`;
  }
}