import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { ItemPerdido, StatusItem } from '../models/item-perdido.model';

@Injectable({ providedIn: 'root' })
export class ItemPerdidoService {
  private readonly api = 'http://localhost:8080/api/itens';
  constructor(private http: HttpClient) {}
  listar(status?: StatusItem): Observable<ItemPerdido[]> {
    return this.tratar(this.http.get<ItemPerdido[]>(this.api, {params: status ? new HttpParams().set('status', status) : undefined}));
  }
  buscarPorId(id: number): Observable<ItemPerdido> {
    return this.tratar(this.http.get<ItemPerdido>(`${this.api}/${id}`));
  }
  cadastrar(obj: ItemPerdido): Observable<ItemPerdido> {
    return this.tratar(this.http.post<ItemPerdido>(this.api, obj));
  }
  atualizar(id: number, obj: ItemPerdido): Observable<ItemPerdido> {
    return this.tratar(this.http.put<ItemPerdido>(`${this.api}/${id}`, obj));
  }
  excluir(id: number): Observable<void> {
    return this.tratar(this.http.delete<void>(`${this.api}/${id}`));
  }
  executarRegra(id: number, status: StatusItem): Observable<ItemPerdido> {
    return this.tratar(this.http.patch<ItemPerdido>(`${this.api}/${id}/status`, {status}));
  }
  private tratar<T>(req: Observable<T>): Observable<T> {
    return req.pipe(catchError((e: HttpErrorResponse) => {
      const mensagem = e.status === 0 ? 'Não foi possível conectar ao backend. Verifique se o Spring Boot está rodando.' :
        e.error?.message || e.error?.detail || (e.status === 400 || e.status === 409 ? 'Operação bloqueada: verifique os dados ou a transição de status.' : 'Não foi possível realizar a operação.');
      return throwError(() => new Error(mensagem));
    }));
  }
}
