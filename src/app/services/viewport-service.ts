import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ViewportService {

  /**
   * Smoothly scrolls to the top of the page.
   */
  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  /**
   * Smoothly scrolls to a specific element on the page.
   * @param elementId The ID of the element to scroll to.
   * @param offset Optional offset from the top (useful for sticky headers).
   */
  scrollToElement(elementId: string, offset: number = 100): void {
    const element = document.getElementById(elementId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
}
