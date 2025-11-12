// Tab Switching
function switchTab(tabName, clickedButton) {
  // Hide all tab contents
  const contents = document.querySelectorAll(".tab-content");
  contents.forEach((content) => {
    content.classList.remove("active");
  });

  // Remove active class from all buttons
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach((btn) => {
    btn.classList.remove("active");
  });

  // Show selected tab
  document.getElementById(tabName).classList.add("active");

  // Add active class to clicked button
  clickedButton.classList.add("active");
}

// Profile Image Upload
const profileInput = document.getElementById("profileInput");
const profilePic = document.getElementById("profilePic");

profileInput.addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = function () {
      profilePic.innerHTML = `<img src="${reader.result}" alt="Profile" style="width: 100%; height: 100%; object-fit: cover;">`;
    };
    reader.readAsDataURL(file);
  }
});

profilePic.addEventListener("click", function () {
  profileInput.click();
});

// Pastikan fungsi switchTab dapat diakses secara global, seperti yang digunakan di HTML
window.switchTab = switchTab;
