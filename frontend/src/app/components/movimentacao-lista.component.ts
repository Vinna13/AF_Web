import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { CATEGORIAS, Movimentacao } from '../models/movimentacao';

@Component({
  selector: 'app-movimentacao-lista',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './movimentacao-lista.component.html',
  styleUrl: './movimentacao-lista.component.css'
})
export class MovimentacaoListaComponent {
  @Input() movimentacoes: Movimentacao[] = [];
  @Output() editar = new EventEmitter<Movimentacao>();
  @Output() excluir = new EventEmitter<Movimentacao>();

  cor(categoria: string): string {
    return CATEGORIAS[categoria] || '#999';
  }
}
