import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Botonera } from "./botonera/botonera";
import { Productos } from "./productos/productos";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Productos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lab2');
  
}

