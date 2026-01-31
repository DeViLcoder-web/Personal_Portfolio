// ========================================
// CONTACT FORM VALIDATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const submitBtn = form.querySelector('.form-submit-btn');
    const successMessage = document.getElementById('formSuccess');

    // Error message elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Validation patterns
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const namePattern = /^[a-zA-Z\s]{2,50}$/;

    // Validation functions
    function validateName() {
        const value = nameInput.value.trim();
        
        if (value === '') {
            showError(nameInput, nameError, 'Name is required');
            return false;
        }
        
        if (value.length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters');
            return false;
        }
        
        if (value.length > 50) {
            showError(nameInput, nameError, 'Name must not exceed 50 characters');
            return false;
        }
        
        if (!namePattern.test(value)) {
            showError(nameInput, nameError, 'Name can only contain letters and spaces');
            return false;
        }
        
        showSuccess(nameInput, nameError);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        
        if (value === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        }
        
        if (!emailPattern.test(value)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        }
        
        showSuccess(emailInput, emailError);
        return true;
    }

    function validateSubject() {
        const value = subjectInput.value.trim();
        
        if (value === '') {
            showError(subjectInput, subjectError, 'Subject is required');
            return false;
        }
        
        if (value.length < 3) {
            showError(subjectInput, subjectError, 'Subject must be at least 3 characters');
            return false;
        }
        
        if (value.length > 100) {
            showError(subjectInput, subjectError, 'Subject must not exceed 100 characters');
            return false;
        }
        
        showSuccess(subjectInput, subjectError);
        return true;
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        
        if (value === '') {
            showError(messageInput, messageError, 'Message is required');
            return false;
        }
        
        if (value.length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters');
            return false;
        }
        
        if (value.length > 1000) {
            showError(messageInput, messageError, 'Message must not exceed 1000 characters');
            return false;
        }
        
        showSuccess(messageInput, messageError);
        return true;
    }

    // Helper functions
    function showError(input, errorElement, message) {
        input.classList.remove('success');
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    function showSuccess(input, errorElement) {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }

    // Real-time validation on blur
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    subjectInput.addEventListener('blur', validateSubject);
    messageInput.addEventListener('blur', validateMessage);

    // Clear error on input
    nameInput.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            nameError.classList.remove('show');
            this.classList.remove('error');
        }
    });

    emailInput.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            emailError.classList.remove('show');
            this.classList.remove('error');
        }
    });

    subjectInput.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            subjectError.classList.remove('show');
            this.classList.remove('error');
        }
    });

    messageInput.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            messageError.classList.remove('show');
            this.classList.remove('error');
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();

        // Check if all validations passed
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Disable submit button
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="btn-text">Sending...</span><i class="fa-solid fa-spinner fa-spin btn-icon"></i>';

            // Simulate form submission (replace with actual API call)
            setTimeout(function() {
                // Show success message
                successMessage.style.display = 'block';
                
                // Reset form
                form.reset();
                
                // Remove success/error classes
                [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                    input.classList.remove('success', 'error');
                });
                
                // Re-enable submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span class="btn-text">Send Message</span><i class="fa-solid fa-paper-plane btn-icon"></i>';
                
                // Hide success message after 5 seconds
                setTimeout(function() {
                    successMessage.style.display = 'none';
                }, 5000);

                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1500);
        } else {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });
});