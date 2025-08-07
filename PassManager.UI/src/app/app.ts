import { Component, OnInit, signal, effect, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    NavbarComponent,
    CommonModule,
    MatDialogModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('PassManager.UI');
  
  isDarkTheme: WritableSignal<boolean> = signal(false);

  constructor() {
    effect(() => {
      const theme = this.isDarkTheme() ? 'dark' : 'light';
      document.body.classList.toggle('dark-theme', this.isDarkTheme());
      localStorage.setItem('theme', theme);
    });
  }

  ngOnInit(): void {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.isDarkTheme.set(savedTheme === 'dark');
    }
  }

  toggleTheme(): void {
    this.isDarkTheme.update(currentValue => !currentValue);
  }
}