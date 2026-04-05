import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup } from '@angular/forms';
import { RolePrefixPipe } from '../../pipes/role-prefix.pipe';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule, RolePrefixPipe],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.css'
})
export class BadgeComponent {

  @Input() form!: FormGroup;
  today: Date = new Date();

  private digits(value: number, length: number): string {
    const mod = 10 ** length;
    const normalized = Math.abs(Math.trunc(value)) % mod;
    return String(normalized).padStart(length, '0');
  }

  get memberId(): string {
    const fullName: string = this.form?.value?.fullName ?? '';
    const role: string = this.form?.value?.role ?? '';

    const seed =
      fullName.length * 2345 +
      role.length * 987 +
      this.today.getDate() * 37 +
      this.today.getMonth() * 19;

    return `VG-${this.today.getFullYear()}-${this.digits(seed, 4)}`;
  }

  get memberNumber(): string {
    const fullName: string = this.form?.value?.fullName ?? '';
    const role: string = this.form?.value?.role ?? '';

    const seed =
      fullName.length * 100_003 +
      role.length * 9_973 +
      (this.today.getFullYear() % 100) * 409 +
      (this.today.getMonth() + 1) * 97 +
      this.today.getDate() * 31;

    return `V${this.digits(seed, 9)}`;
  }

  get memberSinceYear(): number {
    return Math.max(2024, this.today.getFullYear() - 2);
  }

  get validThruDate(): Date {
    const date = new Date(this.today);
    date.setFullYear(date.getFullYear() + 2);
    return date;
  }
}
