import { Component } from '@angular/core';
import { User } from '../models/user'
import { UserProfileService } from '../models/user-Profile/user-profile.service'

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  UserProfileService!:User;
  constructor(private User:UserProfileService) { 
    this.UserProfileService = this.User.userDetail
  }
}
