import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../authService/auth.service';

@Component({
  selector: 'app-color-ut',
  templateUrl: './color-ut.component.html',
  styleUrls: ['./color-ut.component.css']
})
export class ColorUtComponent {
  divColor = signal('red');
  authService = inject(AuthService);
  /**
   * It change the div backgound color
   *
   * @param newColor: string
   */
  changeColor(newColor: string) {
    this.divColor.set(newColor);
  }
}
