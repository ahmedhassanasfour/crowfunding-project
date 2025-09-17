let userButton = document.querySelector(".user");
let campaginButton = document.querySelector(".campagin");
let pledgeButton = document.querySelector(".pledge");
let rightSideContent = document.querySelector(".right-side .content");
let pType = document.querySelector("header.admin p");
let user = JSON.parse(localStorage.getItem("user"));
let arrUsers = [];
let arrCampagins = [];
let arrPledges = [];

// users in admin

if (user.role === "admin" || user.role === "superAdmin") {
  userButton.addEventListener("click", async () => {
    let data = await fetch("/users");
    let res = await data.json();

    //   set data from fetch in seprator arr

    arrUsers = [...res];

    //   show data

    showUsers();
  });

  function showUsers() {
    let table = "";
    if (user.role === "admin") {
      pType.innerHTML = "users";
      arrUsers.forEach((element) => {
        table += `
             <div class="box">
            <div><h4 class="name">${element.name}</h4></div>
            <p class="role">role : ${element.role}</p>
            <p class="isActive">active : ${element.isActive}</p>
            <div class="buttons">
              <button class="active">active</button>
              <button class="notActive">ban</button>
            </div>
          </div>
          `;
      });
    } else if (user.role === "superAdmin") {
      arrUsers.forEach((element) => {
        if (element.role === "superAdmin") {
          table += `
             <div class="box">
            <div><h4 class="name">${element.name}</h4></div>
            <p class="role">role : ${element.role}</p>
            <p class="isActive">active : ${element.isActive}</p>
          </div>
          `;
        } else {
          table += `
             <div class="box">
            <div><h4 class="name">${element.name}</h4></div>
            <p class="role">role : ${element.role}</p>
            <p class="isActive">active : ${element.isActive}</p>
            <div class="buttons">
              <button class="active">active</button>
              <button class="notActive">ban</button>
              ${
                element.role === "admin"
                  ? `<button class="admin">make not admin</button>`
                  : `<button class="notAdmin">make admin</button>`
              }
            </div>
          </div>
          `;
        }
      });
    }
    rightSideContent.innerHTML = table;
  }

  document.addEventListener("click", async (e) => {
    if (
      e.target.classList.contains("active") ||
      e.target.classList.contains("notActive")
    ) {
      let box = e.target.closest(".box");
      let nameTarget = box.querySelector(".name").textContent;

      let users = arrUsers.find((user) => user.name === nameTarget);
      let newStatus = e.target.classList.contains("active");

      await fetch(`/users/${users.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isActive: newStatus,
        }),
      });

      users.isActive = newStatus;

      box.querySelector(".isActive").textContent = `active : ${newStatus}`;
    }
  });

  document.addEventListener("click", async (e) => {
    if (
      e.target.classList.contains("admin") ||
      e.target.classList.contains("notAdmin")
    ) {
      let box = e.target.closest(".box");
      let currentUser = box.querySelector(".name").textContent;

      let user = arrUsers.find((u) => u.name === currentUser);

      let newRole = user.role === "admin" ? "user" : "admin";

      await fetch(`/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });

      user.role = newRole;

      e.target.className = user.role === "admin" ? "admin" : "notAdmin";

      box.querySelector(".role").textContent = `role : ${newRole}`;

      showUsers();
    }
  });

  // campaigns in admin

  campaginButton.addEventListener("click", async () => {
    let data = await fetch("/campaigns");
    let res = await data.json();

    arrCampagins = [...res];

    showCampagins();
  });

  function showCampagins() {
    let table = "";
    pType.innerHTML = "campagins";
    arrCampagins.forEach((element) => {
      table += `
                <div class="box">
            <div><h4 class="name">${element.title}</h4></div>
            <p class="role">dead-line : ${element.deadline}</p>
            <p class="isApproved">isApproved : ${element.isApproved}</p>
            <div class="buttons">
              <button class="approve">true</button>
              <button class="notApprove">false</button>
            </div>
          </div>
  `;
    });
    rightSideContent.innerHTML = table;
  }

  document.addEventListener("click", async (e) => {
    if (
      e.target.classList.contains("approve") ||
      e.target.classList.contains("notApprove")
    ) {
      let box = e.target.closest(".box");
      let currentTitle = box.querySelector(".name").textContent;
      let campaign = arrCampagins.find((c) => c.title === currentTitle);

      let newStatus = e.target.classList.contains("approve");

      await fetch(`/campaigns/${campaign.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isApproved: newStatus,
        }),
      });

      campaign.isApproved = newStatus;

      box.querySelector(
        ".isApproved",
      ).textContent = `isApproved : ${newStatus}`;
    }
  });

  // pledges in admin

  pledgeButton.addEventListener("click", async () => {
    let data = await fetch("/pledges");
    let res = await data.json();

    arrPledges = [...res];

    // localStorage.setItem("pledgeAdmin", JSON.stringify(arrPledges));

    let table = "";
    pType.innerHTML = "pledges";
    arrPledges.forEach((element) => {
      table += `
                <div class="box">
            <div><h4 class="id">${element.id}</h4></div>
            <div><h4 class="name">name : ${element.name}</h4></div>
            <p class="role">campagin : ${element.campaginId}</p>
            <p class="role">amountOfPledge : ${element.amountOfPledge}</p>
          </div>
  `;
    });
    rightSideContent.innerHTML = table;
  });
} else {
  location.href = "sign-in.html";
}
