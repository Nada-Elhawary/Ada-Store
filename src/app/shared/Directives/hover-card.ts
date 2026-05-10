import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHoverCard]'
})
export class HoverCard {

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) { }

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(
      this.element.nativeElement,
      'border-radius',
      '15px'
    );

    this.renderer.setStyle(
      this.element.nativeElement,
      'box-shadow',
      '0px 4px 15px rgba(0,0,0,0.3)'
    );

    this.renderer.setStyle(
      this.element.nativeElement,
      'transition',
      '0.3s ease'
    );
  }

  @HostListener('mouseleave')
  onMouseLeave() {

    this.renderer.removeStyle(
      this.element.nativeElement,
      'border-radius'
    );

    this.renderer.removeStyle(
      this.element.nativeElement,
      'box-shadow'
    );
  }
}
