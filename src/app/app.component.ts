import { Component } from '@angular/core';
import { CompoComponent } from './compo/compo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CompoComponent],
  template: `<app-compo></app-compo>` // renders your standalone component
})
export class AppComponent {}
