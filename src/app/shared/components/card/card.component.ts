import { CartService } from './../../../features/components/cart/services/cart.service';
import { Component, inject, Input } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { RouterLink } from '@angular/router';
import { AsyncPipe, CurrencyPipe, DatePipe, JsonPipe, LowerCasePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { OnSalePipe } from '../../pipes/on-sale-pipe';
import { TermPipe } from '../../pipes/term-pipe';
import { Toast, ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-card',
  imports: [RouterLink, OnSalePipe, TermPipe],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
@Input({ required: true }) product: Product = {} as Product;


private readonly toastService = inject(ToastrService);
private readonly cartService = inject(CartService);

addProductItemToCart(id:string):void{
  this.cartService.addProductToCart(id).subscribe({
    next:(response)=>{
      this.toastService.success(response.message, 'Success');
    },
    error:(error)=>{
      this.toastService.error(error?.error?.message || 'Could not add product.', 'Error');
    }
  });
}

}
