import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Car } from '../../models/car.model';
import { CarState } from '../../services/car-state';
import { CarCard } from '../../components/car-card/car-card';

@Component({
  selector: 'app-cars-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CarCard],
  templateUrl: './cars-list.html',
  styleUrl: './cars-list.scss',
})
export class CarsList implements OnInit {
  carState = inject(CarState);

  allCars: Car[] = [];
  filteredCars: Car[] = [];
  makes: string[] = [];

  // ფილტრები და სორტირება
  searchQuery = '';
  selectedMake = '';
  minYear: number | null = null;
  maxPrice: number | null = null;
  onlyFavorites = false;
  sortBy: 'default' | 'price-asc' | 'price-desc' | 'year-desc' = 'default';

  compareWarning: string | null = null;

  ngOnInit(): void {
    this.carState.loadCarsIfNeeded();
    this.carState.cars$.subscribe((cars) => {
      this.allCars = cars;
      this.makes = Array.from(new Set(cars.map((c) => c.make))).sort();
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let result = [...this.allCars];

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.make.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }

    if (this.selectedMake) {
      result = result.filter((c) => c.make === this.selectedMake);
    }

    if (this.minYear) {
      result = result.filter((c) => c.year >= this.minYear!);
    }

    if (this.maxPrice) {
      result = result.filter((c) => c.price <= this.maxPrice!);
    }

    if (this.onlyFavorites) {
      result = result.filter((c) => this.carState.isFavorite(c.id));
    }

    if (this.sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'year-desc') {
      result.sort((a, b) => b.year - a.year);
    }

    this.filteredCars = result;
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedMake = '';
    this.minYear = null;
    this.maxPrice = null;
    this.onlyFavorites = false;
    this.sortBy = 'default';
    this.applyFilters();
  }

  onToggleFavorite(carId: number): void {
    this.carState.toggleFavorite(carId);
    if (this.onlyFavorites) {
      this.applyFilters();
    }
  }

  onToggleCompare(carId: number): void {
    const res = this.carState.toggleCompare(carId);
    if (!res.success && res.message) {
      this.compareWarning = res.message;
      setTimeout(() => (this.compareWarning = null), 3000);
    } else {
      this.compareWarning = null;
    }
  }
}