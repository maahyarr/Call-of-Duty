const hamburger = document.getElementById('hamburger');
const line1 = document.getElementById('line1');
const line2 = document.getElementById('line2');
const line3 = document.getElementById('line3');

let isOpen = false;

hamburger.addEventListener('click', () => {
  isOpen = !isOpen;
  
  if (isOpen) {
    
    line1.classList.add('rotate-45', 'translate-y-2');
    line2.classList.add('opacity-0');
    line3.classList.add('-rotate-45', '-translate-y-2');
  } else {
    
    line1.classList.remove('rotate-45', 'translate-y-2');
    line2.classList.remove('opacity-0');
    line3.classList.remove('-rotate-45', '-translate-y-2');
  }
});