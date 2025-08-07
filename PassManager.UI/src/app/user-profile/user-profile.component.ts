import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit {
  currentUserEmail: string = '';
  updateEmailForm: FormGroup;
  changePasswordForm: FormGroup;

  updateEmailMessage: string | null = null;
  isUpdateEmailError: boolean = false;

  changePasswordMessage: string | null = null;
  isChangePasswordError: boolean = false;
  passwordStrength: string = '';

  deleteAccountMessage: string | null = null;
  isDeleteAccountError: boolean = false;

  showDeleteConfirmDialog: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.updateEmailForm = this.fb.group({
      newEmail: ['', [Validators.required, Validators.email]],
      passwordForEmail: ['', Validators.required]
    });

    this.changePasswordForm = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', Validators.required],
      newPasswordConfirm: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.authService.getCurrentUserEmail().subscribe({
      next: (email: string) => {
        this.currentUserEmail = email;
      },
      error: (err) => {
        console.error('Kullanıcı e-postası alınırken hata oluştu', err);
        this.deleteAccountMessage = 'Kullanıcı bilgileri alınırken bir hata oluştu.';
        this.isDeleteAccountError = true;
      }
    });

    this.changePasswordForm.get('newPassword')?.valueChanges.subscribe(() => {
      this.checkNewPasswordStrength();
    });
  }

  private clearMessages(): void {
    setTimeout(() => {
      this.updateEmailMessage = null;
      this.changePasswordMessage = null;
      this.deleteAccountMessage = null;
    }, 3000);
  }

  checkNewPasswordStrength(): void {
    const password = this.changePasswordForm.get('newPassword')?.value;
    let strength = 0;

    if (!password) {
      this.passwordStrength = '';
      return;
    }

    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) {
      this.passwordStrength = 'Weak';
    } else if (strength <= 4) {
      this.passwordStrength = 'Medium';
    } else {
      this.passwordStrength = 'Strong';
    }
  }

  onUpdateEmail(): void {
    if (this.updateEmailForm.valid) {
      const { newEmail, passwordForEmail } = this.updateEmailForm.value;
      this.authService.updateEmail(newEmail, passwordForEmail).subscribe({
        next: () => {
          this.currentUserEmail = newEmail;
          this.updateEmailMessage = 'E-posta adresiniz başarıyla güncellendi.';
          this.isUpdateEmailError = false;
          this.updateEmailForm.reset();
          this.clearMessages();
        },
        error: (err) => {
          this.updateEmailMessage = 'E-posta güncelleme başarısız oldu. Lütfen şifrenizi kontrol edin.';
          this.isUpdateEmailError = true;
          this.clearMessages();
          console.error(err);
        }
      });
    }
  }

  onChangePassword(): void {
    if (this.changePasswordForm.valid) {
      const { oldPassword, newPassword, newPasswordConfirm } = this.changePasswordForm.value;
      if (newPassword !== newPasswordConfirm) {
        this.changePasswordMessage = 'Yeni şifreler eşleşmiyor.';
        this.isChangePasswordError = true;
        this.clearMessages();
        return;
      }

      this.authService.changePassword(oldPassword, newPassword).subscribe({
        next: () => {
          this.changePasswordMessage = 'Şifreniz başarıyla değiştirildi.';
          this.isChangePasswordError = false;
          this.changePasswordForm.reset();
          this.passwordStrength = '';
          this.clearMessages();
        },
        error: (err) => {
          this.changePasswordMessage = 'Şifre değiştirme başarısız oldu. Lütfen mevcut şifrenizi kontrol edin.';
          this.isChangePasswordError = true;
          this.clearMessages();
          console.error(err);
        }
      });
    }
  }

  onDeleteAccountClick(): void {
    this.showDeleteConfirmDialog = true;
  }

  cancelDelete(): void {
    this.showDeleteConfirmDialog = false;
  }

  confirmDeleteAccount(): void {
    this.authService.deleteAccount().subscribe({
      next: () => {
        this.deleteAccountMessage = 'Hesabınız kalıcı olarak silindi.';
        this.isDeleteAccountError = false;
        this.clearMessages();
        this.authService.logout();
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.deleteAccountMessage = 'Hesap silme işlemi başarısız oldu.';
        this.isDeleteAccountError = true;
        this.clearMessages();
        console.error(err);
      }
    });
    this.showDeleteConfirmDialog = false;
  }
}