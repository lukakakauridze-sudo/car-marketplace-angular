import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mileageFormat',
  standalone: true,
})
export class MileageFormatPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || isNaN(value)) {
      return 'უცნობი';
    }
    return `${value.toLocaleString('en-US')} კმ`;
  }
}