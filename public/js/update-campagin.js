let updateCampagin = document.querySelector(".update-campagin");
let id = localStorage.getItem("campagin-id");
let fileInput = document.querySelector("#image");
let imageUrl;

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  const reader = new FileReader();

  reader.addEventListener("load", () => {
    imageUrl = reader.result;
  });
  reader.readAsDataURL(file);
});

let newObj;

if (localStorage.getItem("campaginUpdate")) {
  newObj = JSON.parse(localStorage.getItem("campaginUpdate"));
}

(async () => {
  let data = await fetch(`/campaigns`);
  let res = await data.json();

  let a = res.find((e) => e.id == id);

  newObj = {
    title: a.title,
    description: a.description,
    creatorId: a.creatorId,
    goal: a.goal,
    deadline: a.deadline,
    isApproved: a.isApproved,
    image: a.image,
    id: +a.id,
    pledgeAmount: a.pledgeAmount,
  };

  // console.log(newObj);

  localStorage.setItem("campaginUpdate", JSON.stringify(newObj));

  document.querySelector("#title").value = newObj.title;
  document.querySelector("#description").value = newObj.description;
  document.querySelector("#goal").value = newObj.goal;
  document.querySelector("#deadline").value = newObj.deadline;
  imageUrl = newObj.image;
})();

updateCampagin.addEventListener("submit", async (event) => {
  event.preventDefault();

  let title = document.querySelector("#title").value;
  let description = document.querySelector("#description").value;
  let goal = document.querySelector("#goal").value;

  let deadline = document.querySelector("#deadline").value;

  await fetch(`/campaigns/${newObj.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title,
      description: description,
      creatorId: newObj.creatorId,
      goal: +goal,
      deadline: deadline,
      isApproved: false,
      image: imageUrl,
      pledgeAmount: newObj.pledgeAmount,
    }),
  });

  let data = await fetch(`/pledges`);
  let res = await data.json();

  let pledges = res.filter((p) => p.campaginId == newObj.id);

  for (let pledge of pledges) {
    await fetch(`/pledges/${pledge.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titleOfCampagin: title,
      }),
    });
  }
  window.location.href = "index.html";
});
