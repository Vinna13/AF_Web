import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS, Movimentacao } from '../models/movimentacao';

@Component({
  selector: 'app-movimentacao-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './movimentacao-form.component.html',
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
