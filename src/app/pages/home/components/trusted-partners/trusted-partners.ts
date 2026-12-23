
import {
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';

import { Partner } from './models/partners';
import { TrustedPartnersService } from './services/trusted-partners-service';

@Component({
  imports: [],
  selector: 'app-trusted-partners',
  styleUrl: './trusted-partners.css',
  templateUrl: './trusted-partners.html',
})
export class TrustedPartners implements OnInit {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private destroyRef = inject(DestroyRef);
  private trustedPartnersService = inject(TrustedPartnersService);

  partners = signal<Partner[]>([]);

  ngOnInit() {
    this.getPartners();
  }

  getPartners() {
    const subscription = this.trustedPartnersService
      .getPartners()
      .subscribe((data: Partner[]) => this.partners.set(data));

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  constructor() {
    afterNextRender(() => {
      const hostElement: HTMLElement = this.host.nativeElement;

      // Enable reveal animations
      hostElement.classList.add('reveal-ready');

      // --------------------------------
      // 1. SCROLL REVEAL ANIMATIONS
      // --------------------------------

      let intersectionObserver: IntersectionObserver | undefined;

      if ('IntersectionObserver' in window) {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                intersectionObserver?.unobserve(entry.target);
              }
            });
          },
          {
            threshold: 0.12,
            rootMargin: '0px 0px -60px 0px',
          }
        );
      }

      // Register an individual reveal element
      const observeElement = (element: HTMLElement) => {
        if (intersectionObserver) {
          intersectionObserver.observe(element);
        } else {
          // Fallback for unsupported browsers
          element.classList.add('is-visible');
        }
      };

      // Register existing reveal elements
      const existingElements =
        hostElement.querySelectorAll<HTMLElement>('.partner-reveal');

      existingElements.forEach((element) => {
        observeElement(element);
      });

      // --------------------------------
      // 2. OBSERVE DYNAMICALLY ADDED ELEMENTS
      // --------------------------------

      const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (!(node instanceof HTMLElement)) return;

            // Check whether the added element itself needs observing
            if (node.matches('.partner-reveal')) {
              observeElement(node);
            }

            // Check for reveal elements inside the added element
            const nestedElements =
              node.querySelectorAll<HTMLElement>('.partner-reveal');

            nestedElements.forEach((element) => {
              observeElement(element);
            });
          });
        });
      });

      mutationObserver.observe(hostElement, {
        childList: true,
        subtree: true,
      });

      // --------------------------------
      // 3. ORANGE SCROLL PROGRESS LINE
      // --------------------------------

      const timeline = hostElement.querySelector<HTMLElement>(
        '.partners-timeline'
      );

      const progressLine = hostElement.querySelector<HTMLElement>(
        '.partners-timeline-progress'
      );

      const updateProgress = () => {
        if (!timeline || !progressLine) return;

        const rect = timeline.getBoundingClientRect();

        const triggerPoint = window.innerHeight * 0.65;

        const progress = Math.min(
          1,
          Math.max(0, (triggerPoint - rect.top) / rect.height)
        );

        progressLine.style.height = `${progress * 100}%`;
      };

      // Listen to scrolling and resizing
      window.addEventListener('scroll', updateProgress, {
        passive: true,
      });

      window.addEventListener('resize', updateProgress);

      // Initial progress
      updateProgress();

      // --------------------------------
      // 4. CLEANUP
      // --------------------------------

      this.destroyRef.onDestroy(() => {
        intersectionObserver?.disconnect();
        mutationObserver.disconnect();

        window.removeEventListener('scroll', updateProgress);
        window.removeEventListener('resize', updateProgress);
      });
    });
  }
}
