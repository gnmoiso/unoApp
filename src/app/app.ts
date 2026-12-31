import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Navbar } from './components/navbar/navbar';
import { Main } from './components/main/main';
import { Tarjet } from './components/tarjet/tarjet';
import { Time} from './components/time/time';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Main, Tarjet, Time],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('appUno');
}
    