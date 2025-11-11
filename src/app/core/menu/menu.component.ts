import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

interface MenuItem {
  label: string;
  icon?: string;
  path?: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent {
  menuItems: MenuItem[] = [
    {
      label: 'Usuários',
      icon: 'person',
      children: [
        { label: 'Listar Usuários', path: '/users' },
        { label: 'Cadastrar Usuário', path: '/users/new' }
      ]
    },
    {
      label: 'Perfis',
      icon: 'badge',
      children: [
        { label: 'Listar Perfis', path: '/perfil' },
        { label: 'Cadastrar Perfil', path: '/perfil/new' }
      ]
    }
  ];

   // Map para associar cada item ao seu submenu
  subMenuMap = new Map<MenuItem, any>();

  constructor() {
    this.menuItems.forEach(item => {
      if (item.children) {
        this.subMenuMap.set(item, {});
      }
    });
  }
}
