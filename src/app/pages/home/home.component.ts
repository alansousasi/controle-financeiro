import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { Color, ScaleType } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgxChartsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {

  public receitaDespesaData = [
  {
    name: 'Jan',
    series: [
      { name: 'Receita', value: 5000 },
      { name: 'Despesa', value: 3000 }
    ],
  },
  {
    name: 'Fev',
    series: [
      { name: 'Receita', value: 7000 },
      { name: 'Despesa', value: 4000 }
    ],
  },
  {
    name: 'Mar',
    series: [
      { name: 'Receita', value: 6000 },
      { name: 'Despesa', value: 3500 }
    ],
  },
  {
    name: 'Abr',
    series: [
      { name: 'Receita', value: 8000 },
      { name: 'Despesa', value: 4500 }
    ],
  },
  {
    name: 'Mai',
    series: [
      { name: 'Receita', value: 7500 },
      { name: 'Despesa', value: 4200 }
    ],
  },
  {
    name: 'Jun',
    series: [
      { name: 'Receita', value: 9000 },
      { name: 'Despesa', value: 5000 }
    ],
  },
];

 // Gráfico de barras
  barChartData = [
    {
      name: '2025',
      series: [
        { name: 'Jan', value: 1000 },
        { name: 'Feb', value: 1200 },
        { name: 'Mar', value: 900 },
        { name: 'Apr', value: 1400 },
        { name: 'Mai', value: 1300 },
      ],
    },
  ];

  // Gráfico de pizza
  pieChartData = [
    { name: 'Produto A', value: 500 },
    { name: 'Produto B', value: 300 },
    { name: 'Produto C', value: 200 },
    { name: 'Produto D', value: 200 },
    { name: 'Produto E', value: 200 },
  ];

  // Opções dos gráficos
  showLegend = true;
  showLabels = true;
  gradient = false;
  showXAxis = true;
  showYAxis = true;
  xAxisLabel = 'Mês';
  yAxisLabel = 'Vendas';
  colorScheme: Color = {
    name: 'customScheme',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#5AA454', '#A10A28', '#C7B42C', '#AAAAAA','#2B4162','#7B3B5E','#60D394'],
  };

  colorSchemeDespesaReceita: Color = {
    name: 'financialScheme',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#2B4162', '#A10A28'], // Verde para receita, vermelho para despesa
  };



  constructor() {}

}
