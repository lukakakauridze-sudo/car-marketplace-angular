import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, delay, map, throwError } from 'rxjs';
import { Car } from '../models/car.model';

@Injectable({
  providedIn: 'root',
})
export class CarData {
  private http = inject(HttpClient);
  private dataUrl = 'assets/cars.json';

  getCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.dataUrl).pipe(
      delay(400),
      map((cars) => cars.map((car) => ({ ...car, isUserListing: false }))),
      catchError((error) => {
        console.error('მონაცემების წამოღების შეცდომა:', error);
        return throwError(() => new Error('ავტომობილების ჩატვირთვა ვერ მოხერხდა.'));
      })
    );
  }
}