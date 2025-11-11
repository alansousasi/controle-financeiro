import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent, SnackBarData, SnackBarType } from './snack-bar.component';

@Injectable({ providedIn: 'root' })
export class SnackBarService {
  constructor(private snackBar: MatSnackBar) {}

  open(message: string, type: SnackBarType = 'info', actionText?: string, actionCallback?: () => void) {
    this.snackBar.openFromComponent(SnackBarComponent, {
      data: { message, type, actionText, actionCallback } as SnackBarData,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      duration: 4000,
      panelClass: ['custom-snack-bar']
    });
  }

  success(message: string, actionText?: string, actionCallback?: () => void) {
    this.open(message, 'success', actionText, actionCallback);
  }

  error(message: string, actionText?: string, actionCallback?: () => void) {
    this.open(message, 'error', actionText, actionCallback);
  }

  info(message: string, actionText?: string, actionCallback?: () => void) {
    this.open(message, 'info', actionText, actionCallback);
  }
}
