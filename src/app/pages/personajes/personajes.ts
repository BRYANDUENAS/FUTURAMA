import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import datos from '../../../../assets/data/futurama.json'

@Component({
  selector: 'app-personajes',
  imports: [CommonModule, RouterLink],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css'
})
export class Personajes {

futurama = datos
}
