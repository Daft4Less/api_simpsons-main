import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { GestiosProductos, Producto } from '../services/gestios-productos';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listado.html',
  styleUrls: ['./listado.scss'],
})
export class Listado implements OnInit {
  productos: Producto[] = [];

  constructor(
    private gp: GestiosProductos,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  private cargarProductos(): void {
    this.productos = this.gp.get();
  }

  editarProducto(index: number): void {
    console.log('Editando: ', this.productos[index]);
    this.router.navigate(['/producto/editar', index]);
  }

  eliminarProducto(index: number): void {
    if (!confirm('¿Seguro que deseas eliminar este producto?')) {
      return;
    }
    this.gp.delete(index);
    this.cargarProductos();
  }

  get hayProductos(): boolean {
    return this.productos && this.productos.length > 0;
  }
}
