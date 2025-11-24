
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent implements OnInit {

  wishlist: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get('https://ecommerce.routemisr.com/api/v1/wishlist').subscribe({
      next: (res: any) => {
        console.log(res);
        this.wishlist = res.data; 
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
