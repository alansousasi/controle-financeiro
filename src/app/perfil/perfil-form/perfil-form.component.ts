import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { PerfilService } from '../perfil.service';
import { SnackBarService } from '../../snack-bar/snack-bar.service';

@Component({
  selector: 'app-perfil-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './perfil-form.component.html',
  styleUrls: ['./perfil-form.component.scss']
})
export class PerfilFormComponent implements OnInit {
  public form: FormGroup;
  public editing = false;
  private snackBarService = inject(SnackBarService);

  constructor(
    private fb: FormBuilder,
    private perfilService: PerfilService,
    private snackBar: SnackBarService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      descricao: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editing = true;
      this.perfilService.buscarPorId(+id).subscribe(perfil => {
        this.form.patchValue(perfil);
      });
    }
  }

  public save(): void {
    if (this.form.invalid) {
      this.snackBarService.error('Por favor, preencha todos os campos obrigatórios.');
    return;
  }

    const perfil = this.form.value;
    const request = this.editing
      ? this.perfilService.atualizar(perfil.id, perfil)
      : this.perfilService.salvar(perfil);

    request.subscribe({
      next: () => {
        this.snackBar.success(`Perfil ${this.editing ? 'atualizado' : 'criado'} com sucesso!`);
        this.router.navigate(['/perfil']);
      },
      error: () => this.snackBar.error('Erro ao salvar perfil.')
    });
  }

  public goBack(): void {
    this.router.navigate(['/perfil']);
  }
}
