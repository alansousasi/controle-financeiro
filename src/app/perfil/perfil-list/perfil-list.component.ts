import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { PerfilService } from '../perfil.service';
import { Perfil } from '../../models/perfil.model';
import { CommonModule } from '@angular/common';
import { SnackBarService } from '../../snack-bar/snack-bar.service';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-perfil-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    CommonModule,
    FormsModule
  ],
  templateUrl: './perfil-list.component.html',
  styleUrl: './perfil-list.component.scss',
})
export class PerfilListComponent {
  private perfilService = inject(PerfilService);
  private snackBar = inject(SnackBarService);
  private router = inject(Router);

  displayedColumns = ['id', 'nome', 'descricao', 'acoes'];
  dataSource = new MatTableDataSource<Perfil>([]);
  searchValue = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.carregarPerfis();
  }

  carregarPerfis() {
    this.perfilService.listar().subscribe({
      next: (perfis) => {
        this.dataSource.data = perfis;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: () => this.snackBar.error('Erro ao carregar perfis.')
    });
  }

  editar(id: number) {
    this.router.navigate(['/perfil/edit', id]);
  }

  applyFilter() {
    this.dataSource.filter = this.searchValue.trim().toLowerCase();
  }

  excluir(id: number) {
    if (confirm('Deseja excluir este perfil?')) {
      this.perfilService.delete(id).subscribe({
        next: () => {
          this.snackBar.success('Perfil excluído com sucesso!');
          this.carregarPerfis();
        },
        error: () => this.snackBar.error('Erro ao excluir perfil.')
      });
    }
  }
}
