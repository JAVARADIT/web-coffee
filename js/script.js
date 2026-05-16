// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu di klik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// Klik di luar sidebar untuk menghilangkan nav
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

const video = document.querySelector(".hero-video");

video.addEventListener("ended", () => {
  video.currentTime = 0;
  video.play();
});

const cards = document.querySelectorAll(".menu-card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.add("clicked");

    setTimeout(() => {
      card.classList.remove("clicked");
    }, 400);
  });
});

const buyNow = document.getElementById("buyNow");
const cartCountEl = document.querySelector(".cart-count");

let cartCount = 0;

buyNow.addEventListener("click", (e) => {
  e.preventDefault();

  // tambah 1 item ke cart
  cartCount++;
  cartCountEl.textContent = cartCount;

  // efek notif sederhana
  buyNow.innerText = "Diproses...";

  setTimeout(() => {
    buyNow.innerText = "Berhasil Ditambahkan ✔";
  }, 1000);

  setTimeout(() => {
    buyNow.innerText = "beli sekarang";
  }, 2500);
});
