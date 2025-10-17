import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-first',
  imports: [FormsModule, CommonModule],
  templateUrl: './first.html',
  styleUrl: './first.css'
})
export class First {

  hero = {
    name: "",
    power : 0,
    image :'' 
  }

  heros : any [] = [];

  ajout (){
    this.heros.push(this.hero);
    this.hero = {
    name: "",
    power : 0,
    image :'' 
  }
    console.log (this.heros);
  }

}
