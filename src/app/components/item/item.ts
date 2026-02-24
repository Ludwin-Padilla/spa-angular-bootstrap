import { Component, Input, HostBinding } from '@angular/core';

@Component({
  selector: 'app-item',
  standalone: true,
  templateUrl: './item.html',
  styleUrl: './item.css'
})
export class Item {

  @Input() nombre: string = '';
  @Input() descripcion: string = '';

  // 🔥 HostBinding aplicado
  @HostBinding('class')
  hostClasses = 'd-block mb-2';

}