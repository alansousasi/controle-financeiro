import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export type SnackBarType = 'success' | 'error' | 'info';

export interface SnackBarData {
  message: string;
  type: SnackBarType;
  actionText?: string;
  actionCallback?: () => void;
}

@Component({
  selector: 'app-snack-bar',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './snack-bar.component.html',
  styleUrls: ['./snack-bar.component.scss']
})
export class SnackBarComponent {
  visible = false;

  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: SnackBarData,
    private snackBarRef: MatSnackBarRef<SnackBarComponent>
  ) {
    // Aplica uma leve animação de entrada manualmente
    setTimeout(() => (this.visible = true), 10);
  }

  close() {
    this.visible = false;
    setTimeout(() => this.snackBarRef.dismiss(), 300); // aguarda a animação
  }

  action() {
    if (this.data.actionCallback) this.data.actionCallback();
    this.close();
  }
}
