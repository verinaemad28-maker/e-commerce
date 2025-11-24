import { Component, inject, OnInit } from '@angular/core';
import { CartService } from './services/cart.service';
import { Cart } from './models/cart.interface';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit{
  private readonly cartService = inject(CartService);

  cartDetails:Cart={} as Cart;

  ngOnInit(): void {
    this.getLoggedUserData();
  }

  getLoggedUserData():void{
    this.cartService.getLoggedUserCart().subscribe({
      next:(response)=>{
        console.log(response.data);      

        this.cartDetails=response.data;
      },
      error:(error)=>{
        console.log(error);
      }
    });
  }

  removeItem(id:string):void{
    this.cartService.removeSpecificCartItem(id).subscribe({
      next:(response)=>{
        console.log(response);
        this.cartDetails=response.data;
      },
      error:(error)=>{
        console.log(error);
      }
    });
  }

  updateCount(id:string, count:number):void{
    this.cartService.updateCartCount(id, count).subscribe({
      next:(response)=>{
        console.log(response);
        this.cartDetails=response.data;
      },
      error:(error)=>{
        console.log(error);
      }
    });
  }
}
