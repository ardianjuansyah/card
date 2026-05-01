// =========================
// HAMBURGER MENU
// =========================
function toggleMenu(){
  document.getElementById("nav-menu").classList.toggle("active");
}

// =========================
// GALLERY UPLOAD
// =========================
document.addEventListener("DOMContentLoaded", () => {

  const upload = document.getElementById("upload");
  const gallery = document.getElementById("gallery");

  // kalau bukan halaman gallery
  if(!upload || !gallery) return;

  // LOAD AWAL
  renderGallery();

  // =========================
  // UPLOAD FOTO
  // =========================
  upload.addEventListener("change", function(e){

    const file = e.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(event){

      const imageSrc = event.target.result;

      // ambil data lama
      let images = JSON.parse(
        localStorage.getItem("pinkGallery")
      ) || [];

      // ambil like lama
      let likes = JSON.parse(
        localStorage.getItem("pinkLikes")
      ) || [];

      // tambah foto
      images.push(imageSrc);

      // default like baru
      likes.push(0);

      // simpan
      localStorage.setItem(
        "pinkGallery",
        JSON.stringify(images)
      );

      localStorage.setItem(
        "pinkLikes",
        JSON.stringify(likes)
      );

      // render ulang
      renderGallery();

    };

    reader.readAsDataURL(file);

    // reset input
    upload.value = "";

  });

  // =========================
  // RENDER GALLERY
  // =========================
  function renderGallery(){

    // kosongkan gallery
    gallery.innerHTML = "";

    // ambil data
    let images = JSON.parse(
      localStorage.getItem("pinkGallery")
    ) || [];

    // ambil like
    let likes = JSON.parse(
      localStorage.getItem("pinkLikes")
    ) || [];

    // tampilkan
    images.forEach((src, index) => {

      const card = document.createElement("div");

      card.classList.add("gallery-card");

      card.innerHTML = `
      
        <img src="${src}">

        <!-- LIKE -->
        <button class="like-btn" data-index="${index}">
          ❤️ ${likes[index] || 0}
        </button>

        <!-- DELETE -->
        <button class="delete-btn" data-index="${index}">
          ✖
        </button>

      `;

      gallery.appendChild(card);

    });

    // =========================
    // LIKE FOTO
    // =========================
    const likeButtons =
      document.querySelectorAll(".like-btn");

    likeButtons.forEach(btn => {

      btn.addEventListener("click", function(){

        const index = this.dataset.index;

        let likes = JSON.parse(
          localStorage.getItem("pinkLikes")
        ) || [];

        // tambah like
        likes[index]++;

        // simpan
        localStorage.setItem(
          "pinkLikes",
          JSON.stringify(likes)
        );

        // render ulang
        renderGallery();

      });

    });

    // =========================
    // DELETE FOTO
    // =========================
    const deleteButtons =
      document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(btn => {

      btn.addEventListener("click", function(){

        const index = this.dataset.index;

        let images = JSON.parse(
          localStorage.getItem("pinkGallery")
        ) || [];

        let likes = JSON.parse(
          localStorage.getItem("pinkLikes")
        ) || [];

        // hapus foto
        images.splice(index, 1);

        // hapus like
        likes.splice(index, 1);

        // simpan ulang
        localStorage.setItem(
          "pinkGallery",
          JSON.stringify(images)
        );

        localStorage.setItem(
          "pinkLikes",
          JSON.stringify(likes)
        );

        // render ulang
        renderGallery();

      });

    });

  }

});

