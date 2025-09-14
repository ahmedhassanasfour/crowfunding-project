let img = document.querySelector(".image img");
let title = document.querySelector(".content h2");
let description = document.querySelector(".content p");
let prog = document.querySelector(".prog span");
let deadline = document.querySelector(".content .details .deadline");
let pledge = document.querySelector(".content .details .pledge");
let goal = document.querySelector(".content .details .goal");
let pledgeInp = document.querySelector("form .donate-inp");
let donateBtn = document.querySelector("form .donate");
let user = JSON.parse(localStorage.getItem("user"));
let allData = JSON.parse(localStorage.getItem("data"));
let idOfCampagin = JSON.parse(localStorage.getItem("campagin-id"));
let arrData = JSON.parse(localStorage.getItem("pledge")) || [];

let obj = allData.find((element) => {
  return element.id === idOfCampagin;
});

let total;

function renderPledge() {
  let filtered = arrData.filter((item) => item.campaginId === idOfCampagin);
  total = filtered.reduce((sum, item) => sum + Number(item.amountOfPledge), 0);
  pledge.innerHTML = `TOTAL : ${total} EGP`;
}

renderPledge();
prog.style.width = `${(total / obj.goal) * 100}%`;

img.src = obj.image;
title.innerHTML = obj.title;
description.innerHTML = obj.description;
deadline.innerHTML = `END IN : ${obj.deadline}`;
goal.innerHTML = `GOAL : ${obj.goal} EGP`;
donateBtn.addEventListener("click", async (event) => {
  event.preventDefault();

  if (pledgeInp.value !== "") {
    await fetch("http://localhost:3000/pledges", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user.id,
        campaginId: idOfCampagin,
        name: user.name,
        amountOfPledge: pledgeInp.value,
      }),
    });

    let data = await fetch("http://localhost:3000/pledges");
    arrData = await data.json();
    localStorage.setItem("pledge", JSON.stringify(arrData));

    renderPledge();

    await fetch(`http://localhost:3000/campaigns/${idOfCampagin}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pledgeAmount: total,
      }),
    });

    pledgeInp.value = "";
  }
});
