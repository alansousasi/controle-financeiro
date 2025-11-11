import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { UserService  } from '../user.service';
import { User  } from '../../models/user.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SnackBarService } from '../../snack-bar/snack-bar.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    RouterLink,
    CommonModule,
  ],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  private service = inject(UserService);
  private router = inject(Router);
  private snackBarService = inject(SnackBarService);

  displayedColumns = ['id', 'name', 'email','perfil','actions'];
  dataSource = new MatTableDataSource<User>([]);
  searchValue = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.service.getAll().subscribe((users) => {
      this.dataSource.data = users;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter() {
    this.dataSource.filter = this.searchValue.trim().toLowerCase();
  }

  editUser(id: string) {
    this.router.navigate(['/users/edit', id]);
  }

deleteUser(id: string) {
  if (confirm('Deseja excluir este usuário?')) {
    this.service.delete(id).subscribe({
      next: () => {
        this.loadData(); // recarrega a lista
        this.snackBarService.success('Usuário excluído com sucesso');
      },
      error: (err) => {
        this.snackBarService.error('Erro ao excluir usuário');
        console.error(err);
      }
    });
  }
}
}
