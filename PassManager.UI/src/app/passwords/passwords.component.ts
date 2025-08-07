import { Component, OnInit } from '@angular/core';
import { PasswordsService } from '../services/passwords.service';
import { Password } from '../models/password';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'; 
import { faEye, faEyeSlash, faEdit, faTrashAlt, faPlus, faSave, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-passwords',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FontAwesomeModule, FormsModule],
  templateUrl: './passwords.component.html',
  styleUrl: './passwords.component.css'
})
export class PasswordsComponent implements OnInit {
  groupId!: number;
  passwords: Password[] = [];
  allPasswords: Password[] = []; 
  passwordForm!: FormGroup;
  editingPasswordId: number | null = null;
  showPassword = false;
  searchQuery: string = '';

  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faEdit = faEdit;
  faTrashAlt = faTrashAlt;
  faPlus = faPlus;
  faSave = faSave;
  faTimes = faTimes;

  constructor(
    private passwordsService: PasswordsService,
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.groupId = Number(params.get('groupId'));
      if (this.groupId) {
        this.getPasswords();
      }
    });

    this.createPasswordForm();
  }

  createPasswordForm(): void {
    this.passwordForm = this.fb.group({
      title: ['', Validators.required],
      username: ['', Validators.required],
      encryptedPassword: ['', Validators.required],
      url: ['']
    });
  }

  getPasswords(): void {
    this.passwordsService.getPasswordsByGroup(this.groupId).subscribe({
      next: (data) => {
        this.allPasswords = data;
        this.filterPasswords();
      },
      error: (err) => {
        console.error('Failed to get passwords:', err);
      }
    });
  }

  filterPasswords(): void {
    const query = this.searchQuery.toLowerCase();
    if (!query) {
      this.passwords = this.allPasswords;
    } else {
      this.passwords = this.allPasswords.filter(password =>
        (password.title && password.title.toLowerCase().includes(query)) ||
        (password.username && password.username.toLowerCase().includes(query)) ||
        (password.url && password.url.toLowerCase().includes(query))
      );
    }
  }

  addPassword(): void {
    if (this.passwordForm.valid) {
      const newPassword: Password = {
        ...this.passwordForm.value,
        groupId: this.groupId,
        id: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      this.passwordsService.addPassword(newPassword).subscribe({
        next: (addedPassword) => {
          this.allPasswords.push(addedPassword);
          this.filterPasswords();
          this.passwordForm.reset();
        },
        error: (err) => {
          console.error('Failed to add password:', err);
        }
      });
    } else {
      this.passwordForm.markAllAsTouched(); 
    }
  }

  startEdit(password: Password): void {
    this.editingPasswordId = password.id;
    this.passwordForm.patchValue({
      title: password.title,
      username: password.username,
      encryptedPassword: password.encryptedPassword,
      url: password.url
    });
  }

  updatePassword(): void {
    if (this.passwordForm.valid && this.editingPasswordId) {
      const updatedPassword: Password = {
        ...this.passwordForm.value,
        id: this.editingPasswordId,
        groupId: this.groupId,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      this.passwordsService.updatePassword(updatedPassword).subscribe({
        next: () => {
          const index = this.allPasswords.findIndex(p => p.id === updatedPassword.id);
          if (index !== -1) {
            this.allPasswords[index] = updatedPassword;
          }
          this.filterPasswords();
          this.cancelEdit();
        },
        error: (err) => {
          console.error('Failed to update password:', err);
        }
      });
    } else {
      this.passwordForm.markAllAsTouched();
    }
  }

  deletePassword(passwordId: number): void {
    this.passwordsService.deletePassword(passwordId).subscribe({
      next: () => {
        this.allPasswords = this.allPasswords.filter(p => p.id !== passwordId);
        this.filterPasswords();
      },
      error: (err) => {
        console.error('Failed to delete password:', err);
      }
    });
  }

  cancelEdit(): void {
    this.editingPasswordId = null;
    this.passwordForm.reset();
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
