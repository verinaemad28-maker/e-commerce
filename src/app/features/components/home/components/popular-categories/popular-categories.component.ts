import { Component, inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../../../../core/services/categories/categories.service';
import { Category } from '../../../../../core/models/category.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-popular-categories',
  imports: [CarouselModule],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.css'
})
export class PopularCategoriesComponent implements OnInit {
private readonly categoriesService = inject(CategoriesService);

categoriesList: Category[] = [];

 categoriesOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      },
      1100: {
        items: 6
      }
    },
    nav: true
  }

ngOnInit(): void {
  this.getAllCategoriesData();
}

getAllCategoriesData() : void {
  this.categoriesService.getAllCategories().subscribe({
    next: (res) => {
      console.log(res.data);
      this.categoriesList = res.data;
    },
    error: (err) => {
      console.error(err);
    }
  });
}
}
