import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ItemPerdido,StatusItem } from '../../models/item-perdido.model';
import { ItemPerdidoService } from '../../services/item-perdido.service';
@Component({selector:'app-lista',standalone:true,imports:[CommonModule,RouterLink,FormsModule],templateUrl:'./lista.component.html'})
export class ListaComponent implements OnInit {
 itens:ItemPerdido[]=[];filtro:StatusItem|''='';erro='';mensagem='';carregando=false;
 constructor(private service:ItemPerdidoService){}
 ngOnInit(){this.mensagem=history.state?.mensagem || '';this.carregar();}
 carregar(){this.carregando=true;this.erro='';this.service.listar(this.filtro||undefined).subscribe({next:itens=>{this.itens=itens;this.carregando=false;},error:e=>{this.erro=this.tratarErro(e);this.carregando=false;}});}
 avancar(item:ItemPerdido){const proximo:StatusItem=item.status==='PERDIDO'?'REIVINDICADO':'DEVOLVIDO';this.service.executarRegra(item.id!,proximo).subscribe({next:()=>{this.mensagem='Status atualizado!';this.carregar();},error:e=>this.erro=this.tratarErro(e)});}
 excluir(item:ItemPerdido){if(!confirm(`Excluir ${item.nomeItem}?`))return;this.service.excluir(item.id!).subscribe({next:()=>{this.mensagem='Item excluído!';this.carregar();},error:e=>this.erro=this.tratarErro(e)});}
 tratarErro(e:Error){return e.message||'Não foi possível comunicar com o servidor.';}
}
