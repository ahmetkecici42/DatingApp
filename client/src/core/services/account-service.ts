import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { LoginCreds, RegisterCred, User } from '../types/User';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private http=inject(HttpClient);
  private baseUrl="http://localhost:5000/api/account"
  currentUser=signal<User|null>(null)
  
  register(creds:RegisterCred){
     return this.http.post<User>(this.baseUrl+"/register",creds).pipe(
    tap(user=>{
      if (user) {
        this.setCurrentUser(user)
      }
    })
   )
  }
  login(creds:LoginCreds){
   return this.http.post<User>(this.baseUrl+"/login",creds).pipe(
    tap(user=>{
      if (user) {
        this.setCurrentUser(user)
      }
    })
   )
  }
  logout(){
    localStorage.removeItem("current-user")
    this.currentUser.set(null)
  }


  setCurrentUser(user:User){
    localStorage.setItem("current-user",JSON.stringify(user) )
         this.currentUser.set(user)
  }
}
