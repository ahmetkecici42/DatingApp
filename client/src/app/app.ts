import { Component, OnInit } from '@angular/core';
import { Nav } from '../layout/nav/nav';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [Nav, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  //private accountService=inject(AccountService);
  //private http = inject(HttpClient); //yeni version
  //protected readonly title = signal('Selam olsun');
 // protected members = signal<User[]>([]);
//    protected router=inject(Router)

  // constructor(private httpClient:HttpClient){} önerilmeyen yöntem

  async ngOnInit() {
    
    //this.members.set(await this.getMembers());
    // this.setCurrentUser();
    // console.log(localStorage.getItem("current-user"))
  }
  // setCurrentUser(){
  //  const  userString=localStorage.getItem("current-user");
  //  if(!userString) return
  //   const user=JSON.parse(userString)
  //  this.accountService.currentUser.set(user)
  // }

  // async getMembers() {
  //   try {
  //     return lastValueFrom(this.http.get<User[]>('http://localhost:5000/api/appusers'));
  //   } catch (error) {
  //     console.log(error);
  //     throw error;
   //  }
  }
