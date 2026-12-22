import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Car, FuelType, TransmissionType } from '../../models/car.model';
import { CarState } from '../../services/car-state';
import { Auth } from '../../services/auth';
import { MileageFormatPipe } from '../../pipes/mileage-format-pipe';

@Component({
  selector: 'app-my-listings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MileageFormatPipe],
  templateUrl: './my-listings.html',
  styleUrl: './my-listings.scss',
})
export class MyListings implements OnInit {
  private fb = inject(FormBuilder);
  private carState = inject(CarState);
  private authService = inject(Auth);

  userListings: Car[] = [];
  editingCarId: number | null = null;
  submitted = false;
  feedbackMessage: string | null = null;

  fuelTypes: FuelType[] = ['ბენზინი', 'დიზელი', 'ჰიბრიდი', 'ელექტრო'];
  transmissions: TransmissionType[] = ['ავტომატიკა', 'მექანიკა'];

  listingForm = this.fb.group({
    make: ['', [Validators.required, Validators.minLength(2)]],
    model: ['', [Validators.required, Validators.minLength(1)]],
    year: [
      2022,
      [Validators.required, Validators.min(1980), Validators.max(2026)],
    ],
    price: [15000, [Validators.required, Validators.min(500)]],
    mileage: [50000, [Validators.required, Validators.min(0)]],
    fuelType: ['ბენზინი' as FuelType, Validators.required],
    transmission: ['ავტომატიკა' as TransmissionType, Validators.required],
    engineSize: [2.0, [Validators.required, Validators.min(0)]],
    horsepower: [150, [Validators.required, Validators.min(30)]],
    color: ['შავი', Validators.required],
    location: ['თბილისი', Validators.required],
    phone: ['599 00 00 00', [Validators.required, Validators.pattern(/^[0-9+\s-]{9,15}$/)]],
    imageUrl: [
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80',
      Validators.required,
    ],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  get f() {
    return this.listingForm.controls;
  }

  ngOnInit(): void {
    this.carState.loadCarsIfNeeded();
    this.carState.cars$.subscribe(() => {
      this.userListings = this.carState.getUserListings();
    });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.listingForm.invalid) {
      this.listingForm.markAllAsTouched();
      return;
    }

    const val = this.listingForm.getRawValue();
    const carPayload: Omit<Car, 'id' | 'isUserListing'> = {
      make: val.make!,
      model: val.model!,
      year: Number(val.year),
      price: Number(val.price),
      mileage: Number(val.mileage),
      fuelType: val.fuelType!,
      transmission: val.transmission!,
      engineSize: Number(val.engineSize),
      horsepower: Number(val.horsepower),
      color: val.color!,
      imageUrl: val.imageUrl!,
      description: val.description!,
      seller: {
        id: 999,
        name: this.authService.getCurrentUser(),
        phone: val.phone!,
        email: 'user@automarket.ge',
        location: val.location!,
        isDealer: false,
      },
    };

    if (this.editingCarId !== null) {
      this.carState.updateCar({
        ...carPayload,
        id: this.editingCarId,
        isUserListing: true,
      });
      this.showFeedback('განცხადება წარმატებით განახლდა!');
    } else {
      this.carState.addCar(carPayload);
      this.showFeedback('ახალი განცხადება დაემატა!');
    }

    this.resetForm();
  }

  editCar(car: Car): void {
    this.editingCarId = car.id;
    this.listingForm.patchValue({
      make: car.make,
      model: car.model,
      year: car.year,
      price: car.price,
      mileage: car.mileage,
      fuelType: car.fuelType,
      transmission: car.transmission,
      engineSize: car.engineSize,
      horsepower: car.horsepower,
      color: car.color,
      location: car.seller.location,
      phone: car.seller.phone,
      imageUrl: car.imageUrl,
      description: car.description,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteCar(id: number): void {
    if (confirm('ნამდვილად გსურს განცხადების წაშლა?')) {
      this.carState.deleteCar(id);
      if (this.editingCarId === id) {
        this.resetForm();
      }
      this.showFeedback('განცხადება წაიშალა.');
    }
  }

  resetForm(): void {
    this.editingCarId = null;
    this.submitted = false;
    this.listingForm.reset({
      year: 2022,
      price: 15000,
      mileage: 50000,
      fuelType: 'ბენზინი',
      transmission: 'ავტომატიკა',
      engineSize: 2.0,
      horsepower: 150,
      color: 'შავი',
      location: 'თბილისი',
      phone: '599 00 00 00',
      imageUrl:
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80',
    });
  }

  private showFeedback(msg: string): void {
    this.feedbackMessage = msg;
    setTimeout(() => (this.feedbackMessage = null), 3000);
  }
}