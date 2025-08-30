document.addEventListener('DOMContentLoaded', () => {
    // This code runs after the entire HTML document has been loaded.

    const contactButton = document.querySelector('.contact-us');
    if (contactButton) {
        contactButton.addEventListener('click', () => {
            alert("You will be redirected to the contact page shortly.");
            // In a real application, you would use: window.location.href = 'contact.html';
        });
    }

    const enrollButtons = document.querySelectorAll('.enroll-btn, .enroll-today, .enroll-today-footer');
    enrollButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert("This is the enrollment button. It would redirect you to a new page or show a form.");
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // ... (existing code for the home page) ...

    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent the default form submission

            // You can add form validation here if needed

            // Here you would typically send the data to a server using fetch()
            // For a front-end-only example, we'll just show a success message.
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');

            console.log("Form submitted with the following data:");
            console.log("Name:", name);
            console.log("Email:", email);
            console.log("Message:", message);

            alert("Thank you for your message! We will get back to you shortly.");
            contactForm.reset(); // Clear the form fields
        });
    }
});