import { Component, inject} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import datos from '../../../../assets/data/peliculas1.json'

@Component({
  selector: 'app-detalles',
  imports: [],
  templateUrl: './detalles.html',
  styleUrl: './detalles.css'
})
export class Detalles {
  parametro= inject(ActivatedRoute)
  id: any=""
  peliculas = datos.peliculas

  ngOnInit(){
    console.log( this.parametro);

    this.parametro.paramMap.subscribe( p=> {
      this.id= p.get("titulo")
    })

    console.log(this.id);
    

  }
}


