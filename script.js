// Dark/Light Mode Toggle
const toggleBtn = document.querySelector('.toggle-btn');
const body = document.body;

const savedMode = localStorage.getItem('darkMode');
if (savedMode === 'true') {
  body.classList.add('dark');
  toggleBtn.textContent = '🌙';
}

toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  
  if (body.classList.contains('dark')) {
    toggleBtn.textContent = '🌙';
    localStorage.setItem('darkMode', 'true');
  } else {
    toggleBtn.textContent = '☀️';
    localStorage.setItem('darkMode', 'false');
  }
});
