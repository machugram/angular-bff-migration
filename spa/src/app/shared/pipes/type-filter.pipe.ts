import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'typeFilter', standalone: true, pure: true })
export class TypeFilterPipe implements PipeTransform {
  transform<T extends { accountType: string }>(items: T[], type: string): T[] {
    return items.filter(i => i.accountType === type);
  }
}
