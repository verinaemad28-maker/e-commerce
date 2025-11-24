// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-categories',
//   imports: [],
//   templateUrl: './categories.component.html',
//   styleUrl: './categories.component.css'
// })
// export class CategoriesComponent {

// }
import { Component, OnInit, inject } from '@angular/core';
import { Category } from '../../../core/models/category.interface';
import { CategoriesService } from '../../../core/services/categories/categories.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);

  categories: Category[] = [];
  isLoading = false;

  ngOnInit(): void {
    this.getAllCategoriesData();
  }

  getAllCategoriesData(): void {
    this.isLoading = true;
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        console.log(res.data);
        this.categories = res.data; // الـ API راجع {data:[]} زي الـ products
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }
}
