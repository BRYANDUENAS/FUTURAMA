import { Component, inject} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import datos from '../../../../assets/data/futurama.json'

@Component({
  selector: 'app-detallesdepersonajes',
  imports: [],
  templateUrl: './detallesdepersonajes.html',
  styleUrl: './detallesdepersonajes.css'
})
export class Detallesdepersonajes {

  parametro= inject(ActivatedRoute)
  id: any=""
  futurama = datos

  ngOnInit(){
    console.log( this.parametro);

    this.parametro.paramMap.subscribe( p=> {
      this.id= p.get("id")
    })

    console.log(this.id);
    

  }
}

