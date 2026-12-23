
import { afterNextRender, Component, DestroyRef, inject } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
   private destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {

      const elements = document.querySelectorAll<HTMLElement>('.reveal');

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              entry.target.classList.add('is-visible');

              // Animate only once
              observer.unobserve(entry.target);

            }

          });
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -50px 0px'
        }
      );

      elements.forEach((element) => {
        observer.observe(element);
      });

      // Clean up when the component is destroyed
      this.destroyRef.onDestroy(() => {
        observer.disconnect();
      });

    });
  }
}







 



