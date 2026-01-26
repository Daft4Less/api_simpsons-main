import { Routes } from '@angular/router';
import { Formulario } from './components/formulario/formulario';
import { RegistroProducto } from './pages/registro-producto/registro-producto';
import { App } from './app';
import { Listado } from './listado/listado';
import { PersonajesSimpsons } from './page/personajes-simpsons/personajes-simpsons';
import { PersonajeDetalle } from './pages/personaje-detalle/personaje-detalle';
import { PersonasListadoComponent } from './page/personas-crud/personas-listado/personas-listado';
import { PersonaDetalleComponent } from './page/personas-crud/persona-detalle/persona-detalle';
import { ProyectosListadoComponent } from './page/proyectos-crud/proyectos-listado/proyectos-listado';
import { ProyectoDetalleComponent } from './page/proyectos-crud/proyecto-detalle/proyecto-detalle';
import { AsesoriasListadoComponent } from './page/asesorias-crud/asesorias-listado/asesorias-listado';
import { AsesoriaDetalleComponent } from './page/asesorias-crud/asesoria-detalle/asesoria-detalle';
import { UsuariosListadoComponent } from './page/usuarios-crud/usuarios-listado/usuarios-listado';
import { UsuarioDetalleComponent } from './page/usuarios-crud/usuario-detalle/usuario-detalle';


export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full'},
    { path: 'inicio', component: Formulario},
    { path: 'producto/registrar',component: RegistroProducto},
    { path: 'producto/listado',component: Listado},
    { path: 'producto/editar/:id',component: RegistroProducto},
    { path: 'personajes-simpsons', component: PersonajesSimpsons},
    { path: 'personajes-simpsons/:id', component: PersonajeDetalle },
    { path: 'personas', component: PersonasListadoComponent },
    { path: 'personas/nueva', component: PersonaDetalleComponent },
    { path: 'personas/:cedula', component: PersonaDetalleComponent },
    { path: 'proyectos', component: ProyectosListadoComponent },
    { path: 'proyectos/nuevo', component: ProyectoDetalleComponent },
    { path: 'proyectos/:id', component: ProyectoDetalleComponent },
    { path: 'asesorias', component: AsesoriasListadoComponent },
    { path: 'asesorias/nueva', component: AsesoriaDetalleComponent },
    { path: 'asesorias/:id', component: AsesoriaDetalleComponent },
    { path: 'usuarios', component: UsuariosListadoComponent },
    { path: 'usuarios/nuevo', component: UsuarioDetalleComponent },
    { path: 'usuarios/:uid', component: UsuarioDetalleComponent }
    
];
