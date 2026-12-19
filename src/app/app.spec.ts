import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should render the register and add a product to the order', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Good morning, Adrian Kim');

    compiled.querySelector<HTMLButtonElement>('[aria-label="Add Cappuccino to order"]')?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.cart-count')?.textContent?.trim()).toBe('1');
    expect(compiled.querySelector('.total-row')?.textContent).toContain('$4.86');
  });

  it('should complete checkout and preserve the charged total in the receipt', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('[aria-label="Add Cappuccino to order"]')?.click();
    fixture.detectChanges();
    compiled.querySelector<HTMLButtonElement>('.checkout-button')?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('[role="dialog"]')?.textContent).toContain('$4.86');
    expect(compiled.querySelector('.cart-count')?.textContent?.trim()).toBe('0');
  });
});
