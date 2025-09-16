let signUp = document.querySelector(".sign-up");
let backToHome = document.querySelector(".container-sign .close");

backToHome.addEventListener("click", () => {
  window.location.href = "index.html";
});

signUp.addEventListener("submit", async (event) => {
  event.preventDefault();

  let username = document.querySelector("#user").value;
  let password = document.querySelector("#pass").value;
  let email = document.querySelector("#email").value;

  let res = await fetch("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email,
      password: password,
      isActive: true,
      name: username,
      role: "user",
    }),
  });

  if (!res.ok) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Registration not successful!",
    });
  } else {
    Swal.fire({
      title: "DONE",
      text: "Registration is successful",
      icon: "success",
    });
    location.href = "sign-in.html";
  }
});
