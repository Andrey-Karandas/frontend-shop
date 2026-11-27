import { Component, inject, signal } from '@angular/core';
import { AuthenticationService } from '@app/services/auth/authentication.service';
import { UserModel } from '@app/models/user.model'
import { FormsModule } from '@angular/forms';
import { form, FormField, required, email } from '@angular/forms/signals';

@Component({
  imports: [FormsModule, FormField],
  standalone: true,
  selector: 'app-authentication',
  styleUrl: './authentication.css',
  templateUrl: './authentication.html',
})

export class Authentication {
  private readonly authenticationService = inject(AuthenticationService);
  isAuthModalOpen = false;

  readonly model = signal<UserModel>({
    firstName: '',
    middleName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    password: ''
  });

  readonly registerForm = form(this.model, (path) => {
    required(path.firstName);
    required(path.middleName);
    required(path.lastName);
    required(path.phoneNumber);
    required(path.email);
    required(path.password);
    email(path.email);
  });

  openAuthModal(): void {
    this.isAuthModalOpen = true;
  }

  closeAuthModal(): void {
    this.isAuthModalOpen = false;
  }

  onSubmit(): void {

    const newUser = this.model();
    
    this.authenticationService.createUser(newUser).subscribe((response) => {
      console.log('Response: ', response);
    });

    this.closeAuthModal();
  }
}
