// write your JavaScript here
const form = document.getElementById("form");
const emailInput = document.getElementById("email");
const subscribeBtn = document.getElementById("submit");
const successMessage = document.getElementById("successMessage");
const consentCheckbox = document.getElementById("checkbox");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!emailInput.value || !consentCheckbox.checked) {
    return;
  }
  subscribeBtn.disabled = true;
  subscribeBtn.textContent = "Subscribing...";
  subscribeBtn.classList.add("ckecked");

  setTimeout(() => {
    successMessage.classList.add("show");
    subscribeBtn.classList.remove("ckecked");
    emailInput.value = "";
    consentCheckbox.checked = false;
    subscribeBtn.disabled = false;
    subscribeBtn.textContent = "Subscribe";
    setTimeout(() => {
      successMessage.classList.remove("show");
    }, 5000);
  }, 1000);
});
