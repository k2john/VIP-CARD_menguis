import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rolePrefix',
  standalone: true
})
export class RolePrefixPipe implements PipeTransform {

  transform(role: string): string {
    switch (role) {
      case 'Faculty':
        return 'Prof. ';
      case 'Guest':
        return 'Visitor ';
      default:
        return '';
    }
  }

}
