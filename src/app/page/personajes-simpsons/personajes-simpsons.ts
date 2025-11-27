import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { GestionSimpsons } from '../../services/gestion-simpsons';

@Component({
  selector: 'app-personajes-simpsons',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personajes-simpsons.html',
  styleUrls: ['./personajes-simpsons.scss']
})

export class PersonajesSimpsons implements OnInit {

  personajes: any[] = [];

  constructor(private gs: GestionSimpsons) {}

  ngOnInit(): void {
    this.gs.getPersonajes().subscribe({
      next: (resp: any) => {
        console.log('Datos recibidos: ', resp);
        this.personajes = resp.results;
        console.log('Personajes: ', this.personajes);
      },
      error: (err) => {
        console.error('Error al obtener los personajes: ', err);
      },
      complete: () => {
        console.log('Solicitud completada.');
      }
    });
  }
}
