import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { GestionSimpsons } from '../../services/gestion-simpsons';

@Component({
  selector: 'app-personaje-detalle',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personaje-detalle.html',
  styleUrls: ['./personaje-detalle.scss'],
})
export class PersonajeDetalle implements OnInit, OnDestroy {

  personaje: any = null;
  cargando = true;
  error = false;
  currentId: number = 0;

  private routeSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gs: GestionSimpsons
  ) {}

ngOnInit(): void {
  this.routeSub = this.route.paramMap.subscribe(params => {
    const idParam = params.get('id');
    const id = idParam ? Number(idParam) : NaN;

    if (!id || isNaN(id)) {
      this.error = true;
      this.cargando = false;
      return;
    }

    this.currentId = id;
    this.cargarPersonaje(id);
  });
}

private cargarPersonaje(id: number): void {
  this.cargando = true;
  this.error = false;

  this.gs.getPersonaje(id).subscribe({
    next: (data: any) => {
      this.personaje = data;
      this.cargando = false;
    },
    error: (err) => {
      console.error('Error cargando personaje: ', err);
      this.error = true;
      this.cargando = false;
    }
  });
}

irAnterior(): void {
  if (this.currentId > 1) {
    const nuevoId = this.currentId - 1;
    this.router.navigate(['/personajes-simpsons', nuevoId]);
  }
}

irSiguiente(): void {
  const nuevoId = this.currentId + 1;
  this.router.navigate(['/personajes-simpsons', nuevoId]);
}

volverAlListado(): void {
  this.router.navigate(['/personajes-simpsons']);
}

ngOnDestroy(): void {
  this.routeSub?.unsubscribe();
}
}
