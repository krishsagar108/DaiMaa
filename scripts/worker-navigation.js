import { workers } from './worker-data.js';
const path = location.pathname;
if (path.includes('/findcare/')) {
  document.querySelectorAll('.care-card').forEach((card, index) => {
    const id = ['asha','meera','sunita','kavita','lakshmi'][index];
    const button = card.querySelector('.profile-btn');
    if (button) button.addEventListener('click', () => location.href = `../worker-profile/worker-profile.html?id=${id}`);
  });
}
const id = new URLSearchParams(location.search).get('id') || new URLSearchParams(location.search).get('workerId') || 'asha';
const worker = workers[id] || workers.asha;
if (path.includes('/worker-profile/')) {
  const image = document.querySelector('.portrait'); if (image) image.src = worker.image;
  const title = document.querySelector('h1'); if (title) title.textContent = worker.name;
  const role = document.querySelector('.role'); if (role) role.textContent = `${worker.category} & non-medical support`;
  document.title = `${worker.name} | DaiMaa`;
  const book = document.querySelector('.book'); if (book) { book.innerHTML = `Book ${worker.name} · from ₹${worker.price}/hr <strong>→</strong>`; book.onclick = () => location.href = `../booking/booking.html?workerId=${id}`; }
}
if (path.includes('/booking/')) {
  const image = document.querySelector('.caregiver img'); if (image) image.src = worker.image;
  const name = document.querySelector('.caregiver h2'); if (name) name.textContent = worker.name;
  const rate = document.querySelector('.rate strong'); if (rate) rate.textContent = `₹${worker.price}/hour`;
  const confirm = document.querySelector('.confirm'); if (confirm) confirm.textContent = `Confirm & pay ₹1,080　→`;
  document.title = `Book ${worker.name} | DaiMaa`;
}
