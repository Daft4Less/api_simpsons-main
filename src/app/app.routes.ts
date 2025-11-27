import { Routes } from '@angular/router';
import { Formulario } from './components/formulario/formulario';
import { RegistroProducto } from './pages/registro-producto/registro-producto';
import { App } from './app';
import { Listado } from './listado/listado';
import { PersonajesSimpsons } from './page/personajes-simpsons/personajes-simpsons';
import { PersonajeDetalle } from './pages/personaje-detalle/personaje-detalle';


export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full'},
    { path: 'inicio', component: Formulario},
    { path: 'producto/registrar',component: RegistroProducto},
    { path: 'producto/listado',component: Listado},
    { path: 'producto/editar/:id',component: RegistroProducto},
    { path: 'personajes-simpsons', component: PersonajesSimpsons},
    { path: 'personajes-simpsons/:id', component: PersonajeDetalle }
    
];
