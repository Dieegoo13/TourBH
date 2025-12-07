// ========== GALERIA DE FOTOS - MODAL ==========
const fotos = document.querySelectorAll(".galeria .foto img");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

// Abrir modal ao clicar em uma foto
fotos.forEach((foto, index) => {
  foto.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = foto.src;
    currentIndex = index;
  });
});

// Fechar modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Fechar ao clicar fora da imagem
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Navegar para foto anterior
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + fotos.length) % fotos.length;
  modalImg.src = fotos[currentIndex].src;
});

// Navegar para próxima foto
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % fotos.length;
  modalImg.src = fotos[currentIndex].src;
});

// Navegação por teclado (setas e ESC)
document.addEventListener("keydown", (e) => {
  if (modal.style.display === "flex") {
    if (e.key === "ArrowLeft") {
      prevBtn.click();
    } else if (e.key === "ArrowRight") {
      nextBtn.click();
    } else if (e.key === "Escape") {
      modal.style.display = "none";
    }
  }
});

// ========== MENU HAMBURGUER ==========
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Alternar menu mobile
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.classList.toggle("active");
});

// Fechar menu ao clicar em um link
const links = document.querySelectorAll(".nav-links a");
links.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
  });
});
