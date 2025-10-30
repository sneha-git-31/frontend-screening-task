const boxes = document.querySelectorAll('.offer-box');
const totalDisplay = document.getElementById('total');

boxes.forEach(box => {
  box.addEventListener('click', () => {
    // Remove active from all boxes
    boxes.forEach(b => {
      b.classList.remove('active');
      const details = b.querySelector('.details');
      if (details) details.classList.add('hidden');
    });

    // Add active to clicked box
    box.classList.add('active');
    const details = box.querySelector('.details');
    if (details) details.classList.remove('hidden');

    // Update total
    const price = box.querySelector('.price').textContent;
    totalDisplay.textContent = price;

    // Check the radio button automatically
    const radio = box.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
  });
});
