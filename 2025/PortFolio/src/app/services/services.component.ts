import { Component } from '@angular/core';
import { CardComponent } from '../components/card/card.component';
import { CommonModule } from '@angular/common';
import { User } from '../models/user'
import { UserProfileService } from '../models/user-Profile/user-profile.service'


@Component({
  selector: 'app-services',
  standalone: true, 
  imports: [CardComponent, CommonModule ], 
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {

  UserProfileServices!: User;
  

  constructor( private users : UserProfileService ) {
    
    this.UserProfileServices = this.users.userDetail

    console.log(this.UserProfileServices.skills)
  }

  
}
