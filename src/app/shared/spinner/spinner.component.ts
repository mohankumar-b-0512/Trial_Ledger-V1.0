import { Component, Input } from '@angular/core';

@Component({
  selector: 'tl-spinner',
  standalone: true,
  template: `
    @if (block !== false) {
      <div class="tl-loading-block">
        <span class="tl-spinner lg" role="status" aria-label="Loading"></span>
        @if (label) { <span class="small">{{ label }}</span> }
      </div>
    } @else {
      <span class="tl-spinner" role="status" aria-label="Loading"></span>
    }
  `
})
export class SpinnerComponent {
  @Input() block: boolean | '' = false;
  @Input() label = 'Loading…';
}
