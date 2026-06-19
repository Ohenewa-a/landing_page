document.addEventListener("DOMContentLoaded", function() {

    

    // --- 2. Form Submission Handling 
    
    // Contact form
    const contactForm = document.getElementById("contact-form");

    // Listen for the "submit" event (when the user clicks "Send Message")
    contactForm.addEventListener("submit", function(event) {
        // Prevent the default form behavior (which would reload the page)
        event.preventDefault();

        // Sucess alert to the user
        alert("Success! Your message has been sent. Thank you for contacting RichDons Catering.");

        // Resetform fields back to empty
        contactForm.reset();
    });

});
