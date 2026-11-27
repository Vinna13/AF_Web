import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS, Movimentacao } from '../models/movimentacao';

@Component({
  selector: 'app-movimentacao-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form (ngSubmit)="enviar()" class="form">
      <h2>{{ editando ? 'Editar movimentação' : 'Nova movimentação' }}</h2>

      <input name="descricao" [(ngModel)]="form.descricao" placeholder="Descrição" required />

      <select name="tipo" [(ngModel)]="form.tipo">
        <option value="receita">Receita</option>
        <option value="despesa">Despesa</option>
      </select>

      <select name="categoria" [(ngModel)]="form.categoria">
        @for (c of categorias; track c) {
          <option [value]="c">{{ c }}</option>
        }
      </select>

      <input name="valor" type="number" step="0.01" [(ngModel)]="form.valor" placeholder="Valor" />
      <input name="data" type="date" [(ngModel)]="form.data" />

      <button type="submit">{{ editando ? 'Salvar' : 'Adicionar' }}</button>
      @if (editando) {
        <button type="button" (click)="cancelar.emit()">Cancelar</button>
      }
    </form>
  `,
  styles: [`
    .form { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .form h2 { width: 100%; margin: 0; }
    input, select, button { padding: 8px; }
  `],
})
export class MovimentacaoFormComponent implements OnChanges {
  @Input() editando: Movimentacao | null = null;
  @Output() salvar = new EventEmitter<Movimentacao>();
  @Output() cancelar = new EventEmitter<void>();

  categorias = Object.keys(CATEGORIAS);
  form: Movimentacao = this.novoFormulario();

  ngOnChanges() {
    if (this.editando) {
      this.form = { ...this.editando, data: this.editando.data.substring(0, 10) };
    } else {
      this.form = this.novoFormulario();
    }
  }

  novoFormulario(): Movimentacao {
    return {
      descricao: '',
      tipo: 'despesa',
      categoria: 'Alimentação',
      valor: 0,
      data: new Date().toISOString().substring(0, 10),
    };
  }

  enviar() {
    if (!this.form.descricao || this.form.valor <= 0) {
      alert('Preencha a descrição e um valor maior que zero.');
      return;
    }
    this.salvar.emit({ ...this.form });
    this.form = this.novoFormulario();
  }
}
