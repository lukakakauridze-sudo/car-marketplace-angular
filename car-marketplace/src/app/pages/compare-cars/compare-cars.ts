import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Car } from '../../models/car.model';
import { CarState } from '../../services/car-state';
import { MileageFormatPipe } from '../../pipes/mileage-format-pipe';

@Component({
  selector: 'app-compare-cars',
  standalone: true,
  imports: [CommonModule, RouterLink, MileageFormatPipe],
  templateUrl: './compare-cars.html',
  styleUrl: './compare-cars.scss',
})
export class CompareCars implements OnInit {
  carState = inject(CarState);
  comparedCars: Car[] = [];

  ngOnInit(): void {
    this.carState.loadCarsIfNeeded();
    this.carState.cars$.subscribe(() => {
      this.comparedCars = this.carState.getComparedCars();
    });
    this.carState.compare$.subscribe(() => {
      this.comparedCars = this.carState.getComparedCars();
    });
  }

  remove(id: number): void {
    this.carState.removeFromCompare(id);
  }

  clearAll(): void {
    this.carState.clearCompare();
  }
}