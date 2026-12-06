import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ItemPerdido, StatusItem } from '../../models/item-perdido.model';
import { ItemPerdidoService } from '../../services/item-perdido.service';

@Component({selector:'app-formulario', standalone:true, imports:[CommonModule, ReactiveFormsModule, RouterLink], templateUrl:'./formulario.component.html'})
export class FormularioComponent implements OnInit {
  id: number | null = null;
  status: StatusItem = 'PERDIDO';
  erro = ''; salvando = false; carregando = false; falhaCarga = false;
  form = this.fb.nonNullable.group({
    nomeItem: ['', [Validators.required, Validators.pattern(/.*\S.*/), Validators.maxLength(255)]],
    localEncontrado: ['', [Validators.required, Validators.pattern(/.*\S.*/), Validators.maxLength(255)]],
    dataAchado: ['', Validators.required],
    descricaoDevolucao: ['', Validators.maxLength(500)]
  });
  constructor(private fb: FormBuilder, private service: ItemPerdidoService, private route: ActivatedRoute, private router: Router) {}
  get formulario(): FormGroup { return this.form; }
  ngOnInit(): void {
    const valor = this.route.snapshot.paramMap.get('id');
    if (valor !== null) {
      this.id = Number(valor); this.carregando = true;
      this.service.buscarPorId(this.id).subscribe({
        next: item => { this.status = item.status; this.form.patchValue({...item, descricaoDevolucao: item.descricaoDevolucao || ''}); this.carregando = false; },
        error: e => { this.erro = e.message; this.carregando = false; this.falhaCarga = true; }
      });
    }
  }
  salvar(): void {
    if (this.salvando || this.carregando || this.falhaCarga) return;
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.salvando = true; this.erro = '';
    const v = this.form.getRawValue();
    const item: ItemPerdido = {...v, nomeItem:v.nomeItem.trim(), localEncontrado:v.localEncontrado.trim(), status:this.status, descricaoDevolucao:v.descricaoDevolucao.trim() || null};
    const req = this.id === null ? this.service.cadastrar(item) : this.service.atualizar(this.id, item);
    req.subscribe({next: () => { this.router.navigateByUrl('/', {state:{mensagem: this.id === null ? 'Item cadastrado com sucesso!' : 'Item atualizado com sucesso!'}}); }, error: e => { this.erro = e.message; this.salvando = false; }});
  }
}
