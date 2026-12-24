document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('requestForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const service = document.getElementById('service').value;
  const country = document.getElementById('country').value;
  const contact = document.getElementById('contact').value.trim();
  const notes = document.getElementById('notes').value.trim();

  const message = [
    'Hello, I would like to request a virtual SMS number.',
    'Service: ' + service,
    'Country: ' + country,
    'Contact: ' + contact,
    notes ? 'Additional details: ' + notes : ''
  ].filter(Boolean).join('\n');

  const whatsappNumber = ''; // Add your WhatsApp number in international format, digits only.
  if (!whatsappNumber) {
    const blob = new Blob([message], {type: 'text/plain'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'relaysms-request.txt';
    link.click();
    URL.revokeObjectURL(url);
    alert('Your request has been downloaded as a text file. Add your WhatsApp number in script.js to enable direct WhatsApp requests.');
    return;
  }
  window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message), '_blank');
});
