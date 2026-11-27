import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movimentacao } from '../models/movimentacao';

@Injectable({ providedIn: 'root' })
export class MovimentacaoService {
  private apiUrl = 'http://localhost:3000/api/movimentacoes';

  constructor(private http: HttpClient) {}

  listar(): Observable<Movimentacao[]> {
    return this.http.get<Movimentacao[]>(this.apiUrl);
  }

  criar(mov: Movimentacao): Observable<Movimentacao> {
    return this.http.post<Movimentacao>(this.apiUrl, mov);
  }

  atualizar(id: string, mov: Movimentacao): Observable<Movimentacao> {
    return this.http.put<Movimentacao>(`${this.apiUrl}/${id}`, mov);
  }

  excluir(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
