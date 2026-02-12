import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User, UserRole } from '../../models/types';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';
  isLoading = false;
  error = '';

  onLogin = output<User>();

  handleLogin(event: Event) {
    event.preventDefault();
    this.isLoading = true;
    this.error = '';

    setTimeout(() => {
      if (this.username === 'admin' && this.password === 'admin') {
        this.onLogin.emit({
          id: 'u1',
          username: 'admin',
          name: 'System Admin',
          role: UserRole.ADMIN,
          avatar: 'https://picsum.photos/seed/admin/100'
        });
      } else if (this.username === 'user' && this.password === 'user') {
        this.onLogin.emit({
          id: 'u2',
          username: 'user',
          name: 'Staff Member',
          role: UserRole.VIEWER,
          avatar: 'https://picsum.photos/seed/user/100'
        });
      } else {
        this.error = 'Invalid credentials. Hint: admin/admin or user/user';
        this.isLoading = false;
      }
    }, 800);
  }

  handleGuestAccess() {
    this.isLoading = true;
    setTimeout(() => {
      this.onLogin.emit({
        id: 'guest',
        username: 'guest',
        name: 'Guest Observer',
        role: UserRole.VIEWER,
        avatar: 'https://picsum.photos/seed/guest/100'
      });
    }, 500);
  }

  fillAdmin() {
    this.username = 'admin';
    this.password = 'admin';
  }

  fillViewer() {
    this.username = 'user';
    this.password = 'user';
  }
}
