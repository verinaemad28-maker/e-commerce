import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../cart/services/cart.service';

@Component({
  selector: 'app-payments',
  imports: [ReactiveFormsModule],
  templateUrl: './payments.component.html',
  styleUrl: './payments.component.css'
})
export class PaymentsComponent implements OnInit{
  private readonly fb = inject(FormBuilder);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);

  checkOutForm!:FormGroup;

  id:string | null = null;

  ngOnInit(): void {
    this.initForm();
    this.getCartId();
  }

  getCartId():void{
    this.activatedRoute.paramMap.subscribe({
      next:(uelParams)=>{
        this.id = uelParams.get('id')
      }

    })
  }

  initForm():void{
    this.checkOutForm=this.fb.group({
      shippingAddress:this.fb.group({
        details:[null, [Validators.required]],
        phone:[null, [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]],
        city:[null, [Validators.required ]]
      })
    })
  }

  sumbitForm(): void {
  if (this.checkOutForm.valid) {
    this.cartService.checkOutSession(this.id , this.checkOutForm.value).subscribe({
      next:(res)=>{
        console.log(res)
        if(res.status === "success"){
          window.open(res.session.url , '_self')
        }
      },
      error:(err)=>{
        console.log(err)
      }
    })
  //   console.log(this.checkOutForm.value);
  //   alert('Order Submitted Successfully!');
  // } else {
  //   this.checkOutForm.markAllAsTouched();
  }
}
}
