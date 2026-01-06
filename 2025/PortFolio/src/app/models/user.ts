
export class User {
    name: string;  
    age: number;
    profile_pic:string;
    role: string;
    email:string;
    skills: Skills[];  
    projects: Projects[];

    constructor(name: string, age: number,profile_pic:string, role: string,email:string, skills: Skills[], projects: Projects[]) {
        this.name = name;
        this.age = age;
        this.profile_pic=profile_pic;
        this.role = role;
        this.email = email;
        this.skills = skills;
        this.projects = projects;
    }
}

// Skills Class

export class Skills {
    img:string;
    no: number;
    title: string;
    description: string;

    constructor(no: number, img:string, title: string, description: string) {
        this.no = no;
        this.img = img;
        this.title = title;
        this.description = description;
    }
}

export class Projects{
    no:number;
    title:string;
    description:string;

    constructor(no: number, title: string, description: string){
        this.no = no;
        this.title = title;
        this.description = description;
    }

}

