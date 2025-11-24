
import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../environments/environment';


@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brands.component.html',
  styleUrls: ['./brands.component.css']
})
export class BrandsComponent implements OnInit {
  private readonly http = inject(HttpClient);

 
  private apiUrl = environment.baseUrl + 'brands';

  brands: any[] = [];
  isLoading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.loadBrands();
  }

  loadBrands(): void {
    this.isLoading = true;
    this.error = null;
    this.http.get<any>(this.apiUrl).subscribe({
      next: (res) => {
        
        this.brands = res?.data ?? res ?? [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Brands API error:', err);
        this.error = 'Failed to load brands. Try again later.';
        this.isLoading = false;
      }
    });
  }
}
