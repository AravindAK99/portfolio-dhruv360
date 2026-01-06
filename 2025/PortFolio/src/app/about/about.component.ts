import { Component } from '@angular/core';
import { User } from '../models/user';
import { UserProfileService } from '../models/user-Profile/user-profile.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {

  UserDetail!: User;
  about!: string;

  constructor(private user: UserProfileService) {
    this.UserDetail = this.user.userDetail;
    console.log(this.UserDetail);

    this.about = `I am Aravind A K, an MCA graduate from APJ Abdul Kalam Technological University, Kerala, 
completed at the College of Engineering, Chengannur. I hail from Vattappara, a village in Thiruvananthapuram, and hold a BCA degree from UIT Attingal, Thiruvananthapuram.

I worked as a Software Developer Trainee at Tofferide (an e-learning app) in Infopark Kochi from September 2022 to May 2023, where I gained valuable hands-on experience in application development. Following this, I pursued my MCA, further enhancing my technical expertise.

I have successfully completed a course on the MEAN stack and specialize in:

- Web Design: Creating visually appealing and user-friendly layouts using HTML, CSS, and design tools like Figma and Adobe XD.
- Full Stack Web Development: Developing comprehensive web applications using front-end technologies (Angular, React) and back-end solutions (Node.js, MongoDB).

Beyond coding, I am passionate about watching cinema and reading. I am fluent in Malayalam and English, enabling me to work seamlessly in diverse environments.`;
  }
}
