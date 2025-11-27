import { TestBed } from '@angular/core/testing';

import { GestiosProductos } from './gestios-productos';

describe('GestiosProductos', () => {
  let service: GestiosProductos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GestiosProductos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
