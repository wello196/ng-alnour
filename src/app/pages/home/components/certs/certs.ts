
import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  PLATFORM_ID,
} from '@angular/core';

@Component({
  selector: 'app-certs',
  templateUrl: './certs.html',
  styleUrl: './certs.css',
})
export class Certs implements AfterViewInit, OnDestroy {
  private readonly elementRef = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const section: HTMLElement = this.elementRef.nativeElement;

    const elements = section.querySelectorAll(
      '.certificates-heading, .certificates-group:first-child .certificate-card'
    );

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) =>
        element.classList.add('is-visible')
      );
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach((element) => {
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
