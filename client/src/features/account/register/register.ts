import { Component, inject, output } from '@angular/core';
import { RegisterCred } from '../../../core/types/User';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../../core/services/account-service';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  accountService=inject(AccountService)
  cancelRegister=output<boolean>();
  protected creds={} as RegisterCred;
  register(){ 
      this.accountService.register(this.creds).subscribe({
        next:result=>{
          console.log(result)
          this.cancel()
        }
      })
   }

  cancel(){
    this.cancelRegister.emit(false)
  }
}
