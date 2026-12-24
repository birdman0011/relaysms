document.getElementById('year').textContent = new Date().getFullYear();

const requestForm = document.getElementById('requestForm');

requestForm.addEventListener('submit', function (event) {
event.preventDefault();

const service = document.getElementById('service').value;
const country = document.getElementById('country').value;
const contact = document.getElementById('contact').value.trim();
const notes = document.getElementById('notes').value.trim();

const message = [
'New RelaySMS business SMS request',
'',
'Service: ' + service,
'Destination: ' + country,
'Email: ' + contact,
'Campaign details: ' + (notes || 'Not provided')
].join('\n');

const blob = new Blob([message], { type: 'text/plain' });
const url = URL.createObjectURL(blob);
const link = document.createElement('a');

link.href = url;
link.download = 'relaysms-business-request.txt';
link.click();

URL.revokeObjectURL(url);

document.getElementById('formMessage').textContent =
'Your request has been prepared. Please send the downloaded file to RelaySMS support.';
});
