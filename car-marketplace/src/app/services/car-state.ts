import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Car } from '../models/car.model';
import { CarData } from './car-data';

@Injectable({
  providedIn: 'root',
})
export class CarState {
  private carDataService = inject(CarData);

  private readonly USER_CARS_KEY = 'car_marketplace_user_cars';
  private readonly FAVORITES_KEY = 'car_marketplace_favorites';
  private readonly COMPARE_KEY = 'car_marketplace_compare';
  readonly MAX_COMPARE = 3;

  private apiCars: Car[] = [];
  private userCars: Car[] = this.loadFromStorage<Car[]>(this.USER_CARS_KEY, []);

  private carsSubject = new BehaviorSubject<Car[]>([]);
  private favoritesSubject = new BehaviorSubject<number[]>(
    this.loadFromStorage<number[]>(this.FAVORITES_KEY, [])
  );
  private compareSubject = new BehaviorSubject<number[]>(
    this.loadFromStorage<number[]>(this.COMPARE_KEY, [])
  );
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  cars$ = this.carsSubject.asObservable();
  favorites$ = this.favoritesSubject.asObservable();
  compare$ = this.compareSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();
  error$ = this.errorSubject.asObservable();

  private loaded = false;

  loadCarsIfNeeded(): void {
    if (this.loaded) return;
    this.reloadCars();
  }

  reloadCars(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.carDataService.getCars().subscribe({
      next: (cars) => {
        this.apiCars = cars;
        this.loaded = true;
        this.emitAllCars();
        this.loadingSubject.next(false);
      },
      error: (err: Error) => {
        this.errorSubject.next(err.message);
        this.emitAllCars();
        this.loadingSubject.next(false);
      },
    });
  }

  private emitAllCars(): void {
    this.carsSubject.next([...this.userCars, ...this.apiCars]);
  }

  getCarById(id: number): Car | undefined {
    return this.carsSubject.value.find((c) => c.id === id);
  }

  getUserListings(): Car[] {
    return [...this.userCars];
  }

  addCar(carData: Omit<Car, 'id' | 'isUserListing'>): Car {
    const newCar: Car = {
      ...carData,
      id: Date.now(),
      isUserListing: true,
    };
    this.userCars = [newCar, ...this.userCars];
    this.saveToStorage(this.USER_CARS_KEY, this.userCars);
    this.emitAllCars();
    return newCar;
  }

  updateCar(updatedCar: Car): void {
    this.userCars = this.userCars.map((c) =>
      c.id === updatedCar.id ? { ...updatedCar, isUserListing: true } : c
    );
    this.saveToStorage(this.USER_CARS_KEY, this.userCars);
    this.emitAllCars();
  }

  deleteCar(id: number): void {
    this.userCars = this.userCars.filter((c) => c.id !== id);
    this.saveToStorage(this.USER_CARS_KEY, this.userCars);

    if (this.isFavorite(id)) this.toggleFavorite(id);
    if (this.isInCompare(id)) this.removeFromCompare(id);

    this.emitAllCars();
  }

  isFavorite(id: number): boolean {
    return this.favoritesSubject.value.includes(id);
  }

  toggleFavorite(id: number): void {
    const current = this.favoritesSubject.value;
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    this.favoritesSubject.next(updated);
    this.saveToStorage(this.FAVORITES_KEY, updated);
  }

  isInCompare(id: number): boolean {
    return this.compareSubject.value.includes(id);
  }

  toggleCompare(id: number): { success: boolean; message?: string } {
    const current = this.compareSubject.value;
    if (current.includes(id)) {
      this.removeFromCompare(id);
      return { success: true };
    }
    if (current.length >= this.MAX_COMPARE) {
      return {
        success: false,
        message: `შედარებაში მაქსიმუმ ${this.MAX_COMPARE} ავტომობილის დამატება შეიძლება.`,
      };
    }
    const updated = [...current, id];
    this.compareSubject.next(updated);
    this.saveToStorage(this.COMPARE_KEY, updated);
    return { success: true };
  }

  removeFromCompare(id: number): void {
    const updated = this.compareSubject.value.filter((item) => item !== id);
    this.compareSubject.next(updated);
    this.saveToStorage(this.COMPARE_KEY, updated);
  }

  clearCompare(): void {
    this.compareSubject.next([]);
    this.saveToStorage(this.COMPARE_KEY, []);
  }

  getComparedCars(): Car[] {
    const ids = this.compareSubject.value;
    return this.carsSubject.value.filter((c) => ids.includes(c.id));
  }

  private loadFromStorage<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  private saveToStorage<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }
}