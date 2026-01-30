
document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById('contact-form');
  const appointment = document.getElementById('appointment');
  const sentMsg = document.getElementById('sent');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const date = new Date(appointment.value);
    const day = date.getDay();
    const hour = date.getHours();

    // Only Mon–Fri
    if (day === 0 || day === 6) {
      alert("Izberi datum med ponedeljkom in petkom.");
      return;
    }

    // Only 8:00–16:00
    if (hour < 8 || hour > 16) {
      alert("Izberi čas med 8:00 in 16:00.");
      return;
    }

    // Send form via EmailJS
    emailjs.sendForm('service_q685a9j', 'template_1y0tkmb', '#contact-form')
      .then(function(response) {
        console.log('SUCCESS!', response.status, response.text);
        sentMsg.style.display = 'block';
        setTimeout(() => sentMsg.style.display = 'none', 3000);
        form.reset();
      }, function(error) {
        console.error('FAILED...', error);
        alert("Napaka pri pošiljanju. Poskusi znova.");
      });
  });
});

