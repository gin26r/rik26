const projectButtons = document.querySelectorAll(".project-item");
const projectCards = document.querySelectorAll(".card");
const toggleBtn = document.getElementById("toggleSidebar");
const sidebar = document.getElementById("sidebar");

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    projectButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const targetId = button.dataset.target;
    const targetCard = document.getElementById(targetId);

    projectCards.forEach((card) => card.classList.remove("highlight"));
    if (targetCard) {
      targetCard.classList.add("highlight");
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    sidebar.classList.remove("open");
  });
});

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}
