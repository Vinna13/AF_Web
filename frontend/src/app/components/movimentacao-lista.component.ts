import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { CATEGORIAS, Movimentacao } from '../models/movimentacao';

@Component({
  selector: 'app-movimentacao-lista',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  template: `
    @if (movimentacoes.length === 0) {
      <p>Nenhuma movimentação encontrada.</p>
    }
    <ul>
      @for (m of movimentacoes; track m._id) {
        <li [style.border-left-color]="cor(m.categoria)">
          <div class="info">
            <strong>{{ m.descricao }}</strong>
            <small>{{ m.categoria }} • {{ m.data | date: 'dd/MM/yyyy' : 'UTC' }}</small>
          </div>
          <span [class]="m.tipo">
            {{ m.tipo === 'despesa' ? '-' : '+' }}{{ m.valor | currency: 'BRL' }}
          </span>
          <button (click)="editar.emit(m)">Editar</button>
          <button (click)="excluir.emit(m)">Excluir</button>
        </li>
      }
    </ul>
  `,
  styles: [`
    ul { list-style: none; padding: 0; }
    li { display: flex; align-items: center; gap: 12px; padding: 10px;
         margin-bottom: 6px; background: #f5f5f5; border-left: 8px solid #999; }
    .info { flex: 1; display: flex; flex-direction: column; }
    .receita { color: #2e7d32; font-weight: bold; }
    .despesa { color: #c62828; font-weight: bold; }
  `],
})
export class MovimentacaoListaComponent {
  @Input() movimentacoes: Movimentacao[] = [];
  @Output() editar = new EventEmitter<Movimentacao>();
  @Output() excluir = new EventEmitter<Movimentacao>();

  cor(categoria: string): string {
    return CATEGORIAS[categoria] || '#999';
  }
}
