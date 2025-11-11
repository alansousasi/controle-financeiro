import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from '../user.service';
import { User } from '../../models/user.model';
import { SnackBarService } from '../../snack-bar/snack-bar.service';
import { Perfil } from '../../models/perfil.model';
import { PerfilService } from '../../perfil/perfil.service';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';


@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule, MatOptionModule,CommonModule,MatDatepickerModule,MatNativeDateModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private snackBarService = inject(SnackBarService);
  private perfilService = inject(PerfilService);
  perfis: Perfil[] = [];

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    perfil: [null as Perfil | null, Validators.required],
    dataNascimento: [null as Date | null, Validators.required]
  });

  editing = false;
  userId?: string;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editing = true;
      this.userId = id;
     this.service.getById(id).subscribe(user => {
        // Converte string para Date para preencher o datepicker
        const dataNascimento = user.dataNascimento ? new Date(user.dataNascimento) : null;
        this.form.patchValue({ ...user, dataNascimento });
      });
    }

    this.perfilService.listar().subscribe(perfis => {
      this.perfis = perfis;
    });
  }

save() {
  if (this.form.invalid) {
    this.snackBarService.error('Por favor, preencha todos os campos obrigatórios.');
    return;
  }

  //const user = this.form.value as User;

  const formValue = this.form.value;

  const user: User = {
    name: formValue.name!,                // garante que não é null
    email: formValue.email!,              // garante que não é null
    perfil: formValue.perfil || undefined,     // Perfil | null
    dataNascimento: formValue.dataNascimento || undefined  // Date | undefined
  };

  const request = this.editing && this.userId
    ? this.service.update(this.userId, user)
    : this.service.create(user);

  request.subscribe({
    next: () => {
      const message = this.editing ? 'Usuário atualizado com sucesso!' : 'Usuário criado com sucesso!';
      this.snackBarService.success(message);
      this.router.navigate(['/users']);
    },
    error: () => this.snackBarService.error('Erro ao salvar o usuário.')
  });
}

  goBack() {
    this.router.navigate(['/users']);
  }

  comparePerfis(p1: any, p2: any) {
    return p1 && p2 ? p1.id === p2.id : p1 === p2;
  }

}
