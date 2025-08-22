const galleryData = {
  bats: ['bat1.jpg', 'bat2.jpg', 'bat3.jpg', 'bat4.jpg', 'bat5.jpg', 'bat6.jpg', 'bat7.jpg', 'bat8.jpg', 'bat9.jpg', 'bat10.jpg'],
  balls: ['ball1.jpg', 'ball2.jpg', 'ball3.jpg', 'ball4.jpg', 'ball5.jpg', 'ball6.jpg', 'ball7.jpg', 'ball8.jpg', 'ball9.jpg', 'ball10.jpg'],
  gloves: ['glove1.jpg', 'glove2.jpg', 'glove3.jpg', 'glove4.jpg', 'glove5.jpg', 'glove6.jpg', 'glove7.jpg', 'glove8.jpg', 'glove9.jpg', 'glove10.jpg'],
  pads: ['pad1.jpg', 'pad2.jpg', 'pad3.jpg', 'pad4.jpg', 'pad5.jpg', 'pad6.jpg', 'pad7.jpg', 'pad8.jpg', 'pad9.jpg', 'pad10.jpg'],
  shoes: ['shoe1.jpg', 'shoe2.jpg', 'shoe3.jpg', 'shoe4.jpg', 'shoe5.jpg', 'shoe6.jpg', 'shoe7.jpg', 'shoe8.jpg', 'shoe9.jpg', 'shoe10.jpg'],
  jerseys: ['jersey1.jpg', 'jersey2.jpg', 'jersey3.jpg', 'jersey4.jpg', 'jersey5.jpg', 'jersey6.jpg', 'jersey7.jpg', 'jersey8.jpg', 'jersey9.jpg', 'jersey10.jpg'],
  helmets: ['helmet1.jpg', 'helmet2.jpg', 'helmet3.jpg', 'helmet4.jpg', 'helmet5.jpg', 'helmet6.jpg', 'helmet7.jpg', 'helmet8.jpg', 'helmet9.jpg', 'helmet10.jpg'],
  accessories: ['accessory1.jpg', 'accessory2.jpg', 'accessory3.jpg', 'accessory4.jpg', 'accessory5.jpg', 'accessory6.jpg', 'accessory7.jpg', 'accessory8.jpg', 'accessory9.jpg', 'accessory10.jpg']
};

document.addEventListener('DOMContentLoaded', () => {
  const categoryImages = document.querySelectorAll('.category-img');

  categoryImages.forEach(img => {
    img.addEventListener('click', () => {
      const category = img.dataset.category;
      const images = galleryData[category];

      if (images && images.length) {
        const carouselInner = document.getElementById('galleryCarouselInner');
        carouselInner.innerHTML = '';

        images.forEach((src, index) => {
          const item = document.createElement('div');
          item.className = 'carousel-item' + (index === 0 ? ' active' : '');
          item.innerHTML = `<img src="images/${src}" class="d-block w-100 rounded" alt="${category} image">`;
          carouselInner.appendChild(item);
        });

        document.getElementById('galleryTitle').textContent = category.charAt(0).toUpperCase() + category.slice(1);
        new bootstrap.Modal(document.getElementById('galleryModal')).show();
      } else {
        alert("No images found for this category.");
      }
    });
  });
});
