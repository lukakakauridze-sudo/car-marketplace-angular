import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Car } from '../../models/car.model';
import { CarState } from '../../services/car-state';
import { MileageFormatPipe } from '../../pipes/mileage-format-pipe';
import { ContactSeller } from '../../components/contact-seller/contact-seller';

@Component({
  selector: 'app-car-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MileageFormatPipe, ContactSeller],
  templateUrl: './car-detail.html',
  styleUrl: './car-detail.scss',
})
export class CarDetail implements OnInit {
  private route = inject(ActivatedRoute);
  carState = inject(CarState);

  car: Car | undefined;
  compareWarning: string | null = null;

  ngOnInit(): void {
    this.carState.loadCarsIfNeeded();
    const idParam = Number(this.route.snapshot.paramMap.get('id'));

    this.carState.cars$.subscribe(() => {
      this.car = this.carState.getCarById(idParam);
    });
  }

  onToggleFavorite(): void {
    if (this.car) {
      this.carState.toggleFavorite(this.car.id);
    }
  }

  onToggleCompare(): void {
    if (!this.car) return;
    const res = this.carState.toggleCompare(this.car.id);
    if (!res.success && res.message) {
      this.compareWarning = res.message;
      setTimeout(() => (this.compareWarning = null), 3000);
    } else {
      this.compareWarning = null;
    }
  }
}