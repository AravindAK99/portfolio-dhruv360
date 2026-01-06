import { Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { HomeComponent } from './home/home.component';
import { ServicesComponent } from './services/services.component';
import { ProjectsComponent } from './projects/projects.component';
import { AboutComponent } from './about/about.component';
import { CardComponent } from './components/card/card.component';
import { ContactComponent } from './contact/contact.component';
import { ContactsComponent } from './contacts/contacts.component';

export const routes: Routes = [
    {
        path: '', 
        component: MainComponent,
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' }, // Default child route
            { path: 'home', component: HomeComponent },
            { path: 'service', component: ServicesComponent },
            { path: 'project', component: ProjectsComponent },
            { path: 'about', component: AboutComponent },
            { path: 'contact', component: ContactsComponent }
            
        ],
    },
    { path:"i", component:CardComponent},
    { path: '**', redirectTo: 'home'}
];
