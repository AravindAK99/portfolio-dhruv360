import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
    
   Profile: {name:string, age:number, role:string} = {
    name: 'Aravind A K',
    age: 27,
    role: 'Software Developer'
  }
}
