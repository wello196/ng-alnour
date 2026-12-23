import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject
} from '@angular/core';

@Component({
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  private destroyRef = inject(DestroyRef);
  private elementRef = inject(ElementRef<HTMLElement>);

  constructor() {
    afterNextRender(() => {
      const host: HTMLElement = this.elementRef.nativeElement;

      const elements: NodeListOf<HTMLElement> =
        host.querySelectorAll('.reveal');

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      host.classList.add('reveal-enabled');

      const observer = new IntersectionObserver(
        (entries: IntersectionObserverEntry[]) => {
          entries.forEach((entry: IntersectionObserverEntry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: '0px 0px 100px 0px'
        }
      );

      elements.forEach((element: HTMLElement) => {
        observer.observe(element);
      });

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}