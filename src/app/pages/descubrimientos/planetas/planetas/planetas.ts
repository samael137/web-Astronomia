import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-planetas',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './planetas.html',
  styleUrl: './planetas.css'
})
export class Planetas {
  constructor(){
    
  }

}
