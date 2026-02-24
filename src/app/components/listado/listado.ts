import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item } from '../item/item';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule, Item],
  templateUrl: './listado.html',
  styleUrl: './listado.css'
})
export class Listado {

  elementos = [
    { nombre: 'Angular', descripcion: 'Framework de Google para SPA' },
    { nombre: 'Bootstrap', descripcion: 'Framework CSS para estilos rápidos' },
    { nombre: 'TypeScript', descripcion: 'JavaScript con tipado fuerte' }
  ];

  agregarElemento(nombre: string, descripcion: string) {

    if (!nombre || !descripcion) return;

    this.elementos.push({
      nombre,
      descripcion
    });

  }

}