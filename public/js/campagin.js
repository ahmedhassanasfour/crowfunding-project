let campagin = document.querySelector(".campagin");
let fileInput = document.querySelector("#image");
let imageUrl;
let id;

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  const reader = new FileReader();

  reader.addEventListener("load", () => {
    imageUrl = reader.result;
  });
  reader.readAsDataURL(file);
});

campagin.addEventListener("submit", async (event) => {
  event.preventDefault();

  id = JSON.parse(localStorage.getItem("user")).id;
  let title = document.querySelector("#title").value.trim();
  let description = document.querySelector("#description").value.trim();
  let goal = document.querySelector("#goal").value;
  let deadline = document.querySelector("#deadline").value;

  if (!title || !description || !goal || !deadline || !imageUrl) {
    alert("Please fill in all fields and upload an image.");
    return;
  }

  await fetch("/campaigns", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title,
      description: description,
      creatorId: id,
      goal: +goal,
      deadline: deadline,
      isApproved: false,
      image: imageUrl,
      pledgeAmount: 0,
    }),
  });

  location.href = "index.html";
});
