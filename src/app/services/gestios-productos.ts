import { Injectable } from '@angular/core';

export interface Producto {
  codigo: string;
  nombre: string;
  stock: number;
}

@Injectable({
  providedIn: 'root',
})
export class GestiosProductos {

  private productos: Producto[] = [];

  get(): Producto[] {
    return [...this.productos];
  }

  getByIndex(index: number): Producto | null {
    return this.productos[index] ?? null;
  }

  existsCodigo(codigo: string): boolean {
    return this.productos.some(p => p.codigo === codigo);
  }

  add(producto: Producto): boolean {
    if (this.existsCodigo(producto.codigo)) {
      return false; 
    }
    this.productos.push({ ...producto });
    console.log('Producto agregado al servicio:', producto);
    return true;
  }

  update(index: number, producto: Producto): boolean {
    if (index < 0 || index >= this.productos.length) {
      return false;
    }

    const existeOtroConMismoCodigo = this.productos.some(
      (p, i) => p.codigo === producto.codigo && i !== index
    );

    if (existeOtroConMismoCodigo) {
      return false;
    }

    this.productos[index] = { ...producto };
    console.log('Producto actualizado:', this.productos[index]);
    return true;
  }

  delete(index: number): void {
    if (index < 0 || index >= this.productos.length) return;
    const eliminado = this.productos.splice(index, 1);
    console.log('Producto eliminado:', eliminado[0]);
  }
}
