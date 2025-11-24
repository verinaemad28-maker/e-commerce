import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  step = 1; // ⬅️ نبدأ بالخطوة الأولى (الإيميل)

  verifyEmail!: FormGroup;
  verifyCode!: FormGroup;
  verifyPassword!: FormGroup;

  ngOnInit(): void {
    this.initForms();
  }

  initForms(): void {
    // Step 1: Email
    this.verifyEmail = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
    });

    // Step 2: Code
    this.verifyCode = this.fb.group({
      resetCode: [null, [Validators.required, Validators.minLength(4)]],
    });

    // Step 3: Password
    this.verifyPassword = this.fb.group({
      newPassword: [null, [Validators.required, Validators.minLength(6)]],
      confirmPassword: [null, [Validators.required]],
    });
  }

  goToStep(step: number) {
    if (step === 2 && this.verifyEmail.valid) {
      this.step = 2;
    } else if (step === 3 && this.verifyCode.valid) {
      this.step = 3;
    }
  }

  onResetPassword() {
    if (this.verifyPassword.valid) {
      const { newPassword, confirmPassword } = this.verifyPassword.value;

      if (newPassword !== confirmPassword) {
        alert('Passwords do not match!');
        return;
      }

      console.log('Password reset successfully:', newPassword);
      alert('✅ Password reset successful!');
      this.resetAll();
    }
  }

  resetAll() {
    this.step = 1;
    this.verifyEmail.reset();
    this.verifyCode.reset();
    this.verifyPassword.reset();
  }
}