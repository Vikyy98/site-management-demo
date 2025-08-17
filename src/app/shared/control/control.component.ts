import { Component, ViewEncapsulation } from '@angular/core';
import { input } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control', //Host Binding
    '(click)': 'onClick()', //Host Listener
  },
})
export class ControlComponent {
  label = input<string>();

  onClick() {
    console.log('Control clicked');
  }
}
