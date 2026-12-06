import { Component } from '@angular/core';
import { RouterLink,RouterOutlet } from '@angular/router';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,RouterLink],template:`<header><h1>Achados e Perdidos do Câmpus</h1><nav><a routerLink="/">Itens</a><a routerLink="/novo">Cadastrar item</a></nav></header><main><router-outlet /></main>`})
export class AppComponent {}
