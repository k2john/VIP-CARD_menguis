import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BadgeComponent } from './components/badge/badge.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BadgeComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  registrationForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    role: new FormControl('Student'),
    vipPass: new FormControl(false)
  });

}
