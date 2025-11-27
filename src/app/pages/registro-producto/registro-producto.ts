import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { GestiosProductos, Producto } from '../../services/gestios-productos';

@Component({
  selector: 'app-registro-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-producto.html',
  styleUrls: ['./registro-producto.scss'],
})
export class RegistroProducto implements OnInit {

  titulo = 'Registrar producto';
  estilo = 'purple';

  producto: Producto = {
    codigo: '',
    nombre: '',
    stock: 0
  };

  private editIndex: number | null = null;

  constructor(
    private gestiosProductos: GestiosProductos,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam !== null) {
      const index = Number(idParam);
      const productoExistente = this.gestiosProductos.getByIndex(index);

      if (productoExistente) {
        this.producto = { ...productoExistente };
        this.editIndex = index;
        this.titulo = 'Editar producto';
      }
    }
  }

  guardar(): void {
    if (!this.producto.codigo || !this.producto.nombre) {
      alert('Código y nombre son obligatorios');
      return;
    }

    let ok = false;

    if (this.editIndex === null) {
      // Modo registro
      ok = this.gestiosProductos.add(this.producto);
      if (!ok) {
        alert('Ya existe un producto con ese código.');
        return;
      }
    } else {
      // Modo edición
      ok = this.gestiosProductos.update(this.editIndex, this.producto);
      if (!ok) {
        alert('Ya existe otro producto con ese código.');
        return;
      }
    }

    // Limpiar y volver al listado
    this.producto = {
      codigo: '',
      nombre: '',
      stock: 0
    };
    this.editIndex = null;
    this.titulo = 'Registrar producto';

    this.router.navigate(['/producto/listado']);
  }

  borrarFormulario(): void {
    this.producto = {
      codigo: '',
      nombre: '',
      stock: 0
    };
    this.editIndex = null;
    this.titulo = 'Registrar producto';
  }

  get productos(): Producto[] {
    return this.gestiosProductos.get();
  }
}
