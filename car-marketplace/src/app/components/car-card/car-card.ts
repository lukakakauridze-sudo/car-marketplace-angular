import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Car } from '../../models/car.model';
import { MileageFormatPipe } from '../../pipes/mileage-format-pipe';

@Component({
  selector: 'app-car-card',
  standalone: true,
  imports: [CommonModule, RouterLink, MileageFormatPipe],
  templateUrl: './car-card.html',
  styleUrl: './car-card.scss',
})
export class CarCard {
  @Input({ required: true }) car!: Car;
  @Input() isFavorite = false;
  @Input() isInCompare = false;

  @Output() toggleFavorite = new EventEmitter<number>();
  @Output() toggleCompare = new EventEmitter<number>();

  onFavoriteClick(): void {
    this.toggleFavorite.emit(this.car.id);
  }

  onCompareClick(): void {
    this.toggleCompare.emit(this.car.id);
  }
}