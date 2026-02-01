// filter mobil
document.addEventListener('DOMContentLoaded', function () {

  const filterLinks = document.querySelectorAll('#kategoriFilter .nav-link');
  const mobilItems = document.querySelectorAll('.mobil-item');

  filterLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      // aktifkan nav
      filterLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');

      const filter = this.getAttribute('data-filter');

      mobilItems.forEach(item => {
        const category = item.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });

    });
  });

});

// detail mobil
document.querySelectorAll('.gallery-img').forEach(img=>{
    img.onclick = () => {
      previewImg.src = img.src;
      $('#imagePreview').modal('show');
    }
  });