import { Injectable } from '@angular/core';
import { Skills, User, Projects } from '../user'

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {

  userDetail:User
  constructor() { 

    this.userDetail = new User( "Aravind A K", 
                                      27,
                                      "https://neural.love/cdn/thumbnails/1ee4a384-95fe-64b4-ac19-e95493503153/b8175343-bf6a-5c85-9e0c-2eb6b3abf28c.webp?Expires=1798761599&Signature=IX4a9MVFO55YBawFj5rpLiFoQ~P3PfnYdM2W4cNJ6VjuBqfOczqTgQLJ6476sqqGMdpKwCPl9WN5x79XEMMWbYFVs-UuXC1b6yJWShh3XR5C5D7a0HLyqjSbtn81X9CBfQdYFKoeYTv-f1qrlGX9myBY1QwxStUSjWvk4vVJbeQfEqo1SmtMjgG1jpJRNJMs4o0dfTE8gRBYH4ObO~wgCdxuAUFywqfjdJy~YGlacNCzzZuEQlKZ8j30gKra9w9WRnO6JxKdj5jc9mkEfFUjFORfsNVDsevIdFvZUhw58zALOkVtyqzuNbA2DpzabTkZEIRUygMRrt0ay5FO8gSIdA__&Key-Pair-Id=K2RFTOXRBNSROX",
                                      "Software Developer","aravindanil566@gmail.com",
          [
            new Skills(1,"dev.png" , "Web Design", "Creating visually appealing and user-friendly website layouts using HTML, CSS, and design tools like Figma or Adobe XD."), 
            new Skills(2, "ui_ux.png", "UI/UX Design", "Enhancing user experience by designing intuitive and interactive interfaces, focusing on usability and accessibility."), 
            new Skills(3, "full_stack.png",  "Full Stack Web Development", "Building complete web applications using front-end (Angular, React) and back-end (Node.js, MongoDB) technologies.") 
          ],
          [
            new Projects(1, "AA", "aaaaaa"),
            new Projects(2, "BB", "bbbbbb"),
          ]
        );

  }

}
