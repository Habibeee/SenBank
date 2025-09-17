import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header';
import { CarteProfile } from './layout/distributeur-profile/carte-profile';
import { ClientProfile } from './layout/client-profile/client-profile';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [HeaderComponent,
     CarteProfile,
     ClientProfile,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('banking');
}
