import { Component, inject, signal } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { AccountService } from '../../core/services/account-service';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { ToastService } from '../../core/services/toast-service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUserGroup } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-nav',
  imports: [FormsModule, RouterLink, RouterLinkActive,FontAwesomeModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  protected accountService=inject(AccountService)
  protected creds:any={};
  private toastService=inject(ToastService)
 faUserGroup=faUserGroup;
  //protected loggedIn=signal(false);
 private router =inject(Router)
  login(){ 
   this.accountService.login(this.creds).subscribe({
     next:()=>{
    //  this.loggedIn.set(true)
      this.creds={}
     // console.log(result)
     this.router.navigateByUrl("/members")
     this.toastService.success("Başarıyla giriş yapıldı",3000)
     },
     error:err=>{
      this.toastService.error(err.error ,3000)
     }
   })
  }
  logout(){
   //  this.loggedIn.set(false);
        this.router.navigateByUrl("/")

   this.accountService.logout();
  }
}
