import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
   /**
    *
    */
   constructor() {
   this.createToastContainer();
   }
  
  private createToastContainer(){
    if (!document.getElementById("toast-container")) {
       const container=document.createElement("div");
       container.id="toast-container";
       container.className="toast toast-bottom toast-end";
       document.body.appendChild(container);
    }
  }

  private createToastElement(message:string,alertClass:string,duration=5000){
    const toastContainer=document.getElementById("toast-container");
    if(!toastContainer) return;
    const messageContainer=document.createElement("div");
    messageContainer.className=`alert ${alertClass} shadow-lg`;
    messageContainer.innerHTML=`
    <span>${message}</span>
    <button class="ml-4 btn btn-sm btn-ghost">x</button>
    `

    messageContainer.querySelector("button")?.addEventListener("click",()=>{
      toastContainer.removeChild(messageContainer);
    });
    toastContainer.append(messageContainer)


    setTimeout(() => {
       toastContainer.removeChild(messageContainer);
    }, duration);
  }

  success(messsage:string,duration?:number){
     this.createToastElement(messsage,"alert-success",duration)
  }
   error(messsage:string,duration?:number){
     this.createToastElement(messsage,"alert-error",duration)
  }
   warning(messsage:string,duration?:number){
     this.createToastElement(messsage,"alert-warning",duration)
  }
   info(messsage:string,duration?:number){
     this.createToastElement(messsage,"alert-info",duration)
  }
}
