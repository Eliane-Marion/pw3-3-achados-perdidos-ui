import { Routes } from '@angular/router';
import { ListaComponent } from './components/listagem/lista.component';
import { FormularioComponent } from './components/formulario/formulario.component';
export const routes: Routes = [
 {path:'',component:ListaComponent},
 {path:'novo',component:FormularioComponent},
 {path:'editar/:id',component:FormularioComponent},
 {path:'**',redirectTo:''}
];
