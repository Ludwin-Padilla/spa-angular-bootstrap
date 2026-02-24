import { Component } from '@angular/core';

@Component({
  selector: 'app-prueba',
  standalone: true,   // 🔥 ESTO ES CLAVE
  imports: [],
  templateUrl: './prueba.html',
  styleUrl: './prueba.css',
})
export class Prueba {}