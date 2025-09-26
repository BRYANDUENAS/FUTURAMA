import { Component } from '@angular/core';
import datos from '../../../../assets/data/peliculas1.json'
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-productos',
  imports: [CommonModule, RouterLink],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {

  peliculas = datos.peliculas

}
