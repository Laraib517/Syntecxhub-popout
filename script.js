const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const okBtn = document.getElementById("okBtn");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("modal");

openModal.addEventListener("click", () => {
  modal.classList.add("active");
  overlay.classList.add("active");
});

function closePopup() {
  modal.classList.remove("active");
  overlay.classList.remove("active");
}

closeModal.addEventListener("click", closePopup);
okBtn.addEventListener("click", closePopup);
overlay.addEventListener("click", closePopup);
