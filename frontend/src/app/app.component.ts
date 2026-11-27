import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS, Movimentacao } from './models/movimentacao';
import { MovimentacaoService } from './services/movimentacao.service';
import { MovimentacaoFormComponent } from './components/movimentacao-form.component';
import { MovimentacaoListaComponent } from './components/movimentacao-lista.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, MovimentacaoFormComponent, MovimentacaoListaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  movimentacoes: Movimentacao[] = [];
  editando: Movimentacao | null = null;
  filtroCategoria = '';
  categorias = Object.keys(CATEGORIAS);

  constructor(private service: MovimentacaoService) {}

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.service.listar().subscribe({
      next: (dados) => (this.movimentacoes = dados),
      error: () => alert('Erro ao carregar movimentações. A API está rodando?'),
    });
  }

  salvar(mov: Movimentacao) {
    if (this.editando && this.editando._id) {
      this.service.atualizar(this.editando._id, mov).subscribe(() => {
        this.editando = null;
        this.carregar();
      });
    } else {
      this.service.criar(mov).subscribe(() => this.carregar());
    }
  }

  excluir(mov: Movimentacao) {
    if (confirm(`Excluir "${mov.descricao}"?`)) {
      this.service.excluir(mov._id!).subscribe(() => this.carregar());
    }
  }

  // ---------- filtro ----------
  get filtradas(): Movimentacao[] {
    if (!this.filtroCategoria) return this.movimentacoes;
    return this.movimentacoes.filter((m) => m.categoria === this.filtroCategoria);
  }

  // ---------- saldo ----------
  get totalReceitas(): number {
    return this.movimentacoes
      .filter((m) => m.tipo === 'receita')
      .reduce((soma, m) => soma + m.valor, 0);
  }

  get totalDespesas(): number {
    return this.movimentacoes
      .filter((m) => m.tipo === 'despesa')
      .reduce((soma, m) => soma + m.valor, 0);
  }

  get saldo(): number {
    return this.totalReceitas - this.totalDespesas;
  }
}
