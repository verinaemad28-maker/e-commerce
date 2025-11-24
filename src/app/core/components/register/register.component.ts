import { AuthService } from './../services/auth.service';
import { Component, inject } from '@angular/core';

import{ AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  private readonly authService= inject(AuthService);
  private readonly router= inject(Router);
  msgError:string=''; 

  isLoading:boolean=false;

  registerForm:FormGroup=new FormGroup({  
    name:new FormControl(null,[Validators.required , Validators.minLength(3), Validators.maxLength(20)]),
    email:new FormControl(null,[Validators.required,Validators.email]),
    password:new FormControl(null,[Validators.required,Validators.pattern(/^\w{6,}$/)]),
    rePassword:new FormControl(null,[Validators.required,Validators.pattern(/^\w{6,}$/)]),
    phone:new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)])
  }  , {validators:this.confirmPassword}
);


  confirmPassword(group:AbstractControl){
    return group.get('password')?.value===group.get('rePassword')?.value ? null : {mismatch:true};
  }



  submitForm():void{
    if(this.registerForm.valid){
      this.isLoading=true;

    this.authService.registerForm(this.registerForm.value).subscribe({
      next:(response)=>{
        console.log(response);
        if(response.message==='success'){
          this.registerForm.reset();
          
          this.msgError='';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        }
        this.isLoading=false;
      },
      error:(error)=>{
        console.log(error);
        this.msgError=error.error.message;
        this.isLoading=false;
      }
    });
    }
  }
}
