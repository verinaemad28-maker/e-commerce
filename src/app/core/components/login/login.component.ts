import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 private readonly authService= inject(AuthService);
  private readonly router= inject(Router);
  private readonly cookieService= inject(CookieService);
  msgError:string=''; 

  isLoading:boolean=false;

  loginForm:FormGroup=new FormGroup({  
    email:new FormControl(null,[Validators.required,Validators.email]),
    password:new FormControl(null,[Validators.required,Validators.pattern(/^\w{6,}$/)]),
  });


  submitForm():void{
    if(this.loginForm.valid){
      this.isLoading=true;

    this.authService.loginForm(this.loginForm.value).subscribe({
      next:(response)=>{
        console.log(response);
        if(response.message==='success'){
          this.loginForm.reset();

          this.cookieService.set('token', response.token);

          console.log(this.cookieService.get('token'));

          this.router.navigate(['/home']);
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
