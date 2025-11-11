import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

interface SubMenuItem {
  label: string;
  route: string;
}

interface SubMenu {
  icon: string;
  label: string;
  open: boolean;
  items: SubMenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    MatListModule,
    MatIconModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit, OnDestroy {
  collapsed = false;
  private routerSub!: Subscription;

  constructor(private router: Router) {}

  menuItems = [
    { icon: 'home', label: 'Início', route: '/' },
    { icon: 'info', label: 'Sobre', route: '/about' },
  ];

    subMenus: SubMenu[] = [
    {
      icon: 'payments',
      label: 'Financeiro',
      open: false,
      items: [
        { label: 'Contas a pagar', route: '/financeiro/pagar' },
        { label: 'Contas a receber', route: '/financeiro/receber' },
      ],
    },
    {
      icon: 'settings',
      label: 'Configurações',
      open: false,
      items: [
        { label: 'Usuários', route: 'users' },
        { label: 'Perfis', route: 'perfil' },
      ],
    },
  ];

  ngOnInit() {
  // Inicializa o estado do menu conforme a rota ativa
  this.updateMenuStates();

  // Atualiza sempre que houver mudança de rota
  this.routerSub = this.router.events
    .pipe(filter(event => event instanceof NavigationEnd))
    .subscribe(() => {
      this.updateMenuStates();
    });
}

toggleSubMenu(menu: SubMenu) {
  // Fecha todos os outros submenus, exceto o atual
  this.subMenus.forEach((m) => {
    if (m !== menu) m.open = false;
  });
  // Alterna o estado de abertura do submenu clicado
  menu.open = !menu.open;
}

/** quando clicar em um item do submenu */
onSubMenuClick(menu: SubMenu, sub: SubMenuItem) {
  // mantém o pai aberto
  this.subMenus.forEach((m) => {
    m.open = m === menu;
  });
}

  /** retorna se algum filho está ativo */
  isSubMenuActive(menu: SubMenu): boolean {
    const currentRoute = location.pathname;
    return menu.items.some((item) => currentRoute === item.route);
  }

  /** Atualiza quais submenus devem ficar abertos e quais são ativos */
  private updateMenuStates(): void {
    this.subMenus.forEach(menu => {
      const ativo = this.isSubMenuActive(menu);
      menu.open = ativo || menu.open; // mantém aberto se houver filho ativo      // novo campo para destacar o pai
    });
  }

  ngOnDestroy() {
    if (this.routerSub) this.routerSub.unsubscribe();
  }

  toggleCollapse() {
    this.collapsed = !this.collapsed;
  }

  toggleTheme() {
    document.body.classList.toggle('dark-theme');
  }

  logout() {
    alert('Você saiu do sistema.');
  }

  isRouteActive(route: string): boolean {
    const current = this.router.url;
    return current === route || current.startsWith(route + '/');
  }

  private closeAllSubMenus(): void {
     this.subMenus.forEach(menu => {
    menu.open = false;
    });
  }
  onMenuItemClick() {
    this.closeAllSubMenus();
  }

}
