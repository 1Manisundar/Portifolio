import { Component, OnInit, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent implements OnInit, AfterViewInit {

  ngOnInit() {
    this.initializeFormValidation();
  }

  ngAfterViewInit() {
    this.setupFormAnimations();
  }

  private initializeFormValidation() {
    const form = document.getElementById('contactForm') as HTMLFormElement;
    
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleFormSubmit(form);
      });

      // Add real-time validation
      const inputs = form.querySelectorAll('input, select, textarea');
      inputs.forEach(input => {
        input.addEventListener('blur', () => this.validateField(input as HTMLInputElement));
        input.addEventListener('input', () => this.clearError(input as HTMLInputElement));
      });
    }
  }

  private setupFormAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach(group => {
      const input = group.querySelector('input, select, textarea') as HTMLInputElement;
      const label = group.querySelector('label');
      
      if (input && label) {
        // Float label animation
        input.addEventListener('focus', () => {
          label.style.transform = 'translateY(-20px) scale(0.85)';
          label.style.color = '#06b6d4';
        });
        
        input.addEventListener('blur', () => {
          if (!input.value) {
            label.style.transform = '';
            label.style.color = '';
          }
        });

        // Check if input has value on load
        if (input.value) {
          label.style.transform = 'translateY(-20px) scale(0.85)';
        }
      }
    });
  }

  private validateField(input: HTMLInputElement): boolean {
    const formGroup = input.closest('.form-group');
    let isValid = true;
    let errorMessage = '';

    // Remove existing error
    this.clearError(input);

    // Required field validation
    if (input.hasAttribute('required') && !input.value.trim()) {
      isValid = false;
      errorMessage = 'This field is required';
    }

    // Email validation
    if (input.type === 'email' && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
    }

    // Show error if invalid
    if (!isValid && formGroup) {
      this.showError(formGroup, errorMessage);
    }

    return isValid;
  }

  private showError(formGroup: Element, message: string) {
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }

    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.cssText = `
      color: #ef4444;
      font-size: 0.8rem;
      margin-top: 0.25rem;
      opacity: 0;
      transform: translateY(-10px);
      transition: all 0.3s ease;
    `;
    
    formGroup.appendChild(errorElement);
    
    // Animate in
    setTimeout(() => {
      errorElement.style.opacity = '1';
      errorElement.style.transform = 'translateY(0)';
    }, 10);

    // Add error styling to input
    const input = formGroup.querySelector('input, select, textarea') as HTMLElement;
    if (input) {
      input.style.borderBottomColor = '#ef4444';
    }
  }

  private clearError(input: HTMLInputElement) {
    const formGroup = input.closest('.form-group');
    if (formGroup) {
      const errorMessage = formGroup.querySelector('.error-message');
      if (errorMessage) {
        errorMessage.remove();
      }
      input.style.borderBottomColor = '';
    }
  }

  private async handleFormSubmit(form: HTMLFormElement) {
    const submitBtn = form.querySelector('.submit-btn') as HTMLButtonElement;
    const formData = new FormData(form);
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isFormValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input as HTMLInputElement)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      this.shakeForm(form);
      return;
    }

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      // Simulate API call (replace with actual form submission)
      await this.simulateFormSubmission(formData);
      
      // Show success state
      submitBtn.classList.remove('loading');
      submitBtn.classList.add('success');
      
      // Reset form after delay
      setTimeout(() => {
        form.reset();
        submitBtn.classList.remove('success');
        submitBtn.disabled = false;
        this.showSuccessMessage();
      }, 2000);

    } catch (error) {
      // Show error state
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      this.showErrorMessage();
    }
  }

  private async simulateFormSubmission(formData: FormData): Promise<void> {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });
  }

  private shakeForm(form: HTMLFormElement) {
    form.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
      form.style.animation = '';
    }, 500);

    // Add shake animation to CSS
    const style = document.createElement('style');
    style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }
    `;
    document.head.appendChild(style);
  }

  private showSuccessMessage() {
    this.showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
  }

  private showErrorMessage() {
    this.showNotification('Failed to send message. Please try again later.', 'error');
  }

  private showNotification(message: string, type: 'success' | 'error') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      color: white;
      font-weight: 600;
      z-index: 1000;
      transform: translateX(400px);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      ${type === 'success' 
        ? 'background: linear-gradient(135deg, #10b981, #059669);' 
        : 'background: linear-gradient(135deg, #ef4444, #dc2626);'
      }
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after delay
    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }
}
