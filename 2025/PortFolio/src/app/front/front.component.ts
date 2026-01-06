import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-front',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatTooltipModule, FormsModule], 
    templateUrl: './front.component.html',
    styleUrls: ['./front.component.css'] // Correct property name
})
export class FrontComponent {

    isActive: boolean = false;
    num:string=''

    constructor(){}

    

    got(num:string):string{
        console.log(this.num)
        return num  
    }

}
