let login = document.querySelector(".login");
let backToHome = document.querySelector(".container-sign .close");

backToHome.addEventListener("click", () => {
  window.location.href = "index.html";
});

login.addEventListener("submit", async (event) => {
  event.preventDefault();

  let email = document.querySelector("#email").value;
  let password = document.querySelector("#pass").value;

  let data = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email,
      password: password,
    }),
  });

  if (!data.ok) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Invalid email or password",
    });
    return;
  } else {
    alert(`sign-in successful!`);
  }

  let res = await data.json();

  console.log(JSON.stringify(res.user));

  localStorage.setItem("user", JSON.stringify(res.user));

  window.location.href = "index.html";
});
