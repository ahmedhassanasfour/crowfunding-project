let container = document.querySelector(".all-data .container");
let userDataContainer = document.querySelector(".user-data .container");
let header = document.querySelector(".header");
let headOfSectionCampagin = document.querySelector(".title-of-userCampagin");
let arrData = [];

if (localStorage.getItem("data")) {
  arrData = JSON.parse(localStorage.getItem("data"));
}

(async () => {
  let data = await fetch("http://localhost:3000/campaigns");
  let res = await data.json();

  arrData = [...res];
  localStorage.setItem("data", JSON.stringify(arrData));

  //   show data in container
  showData();
})();

function showData() {
  let table = "";
  if (arrData.length > 0) {
    arrData.forEach((data) => {
      if (data.isApproved) {
        table += `
                  <div class="box">
              <img src="${data.image}"  alt="${data.title}" />
              <div class="content">
                <h3>${data.title}</h3>
                <p class="description-box">${data.description}</p>
                <div class="details"><p class="end-date">${data.deadline}</p>
                 <p class="pledge">total: ${data.pledgeAmount}</p>
                <p class="goals">goal: ${data.goal}</p>
                </div>
              </div>
              <div class="prog">
                <span style="width:${
                  (data.pledgeAmount / data.goal) * 100
                }%"></span>
              </div>
              <button class="details-btn" type="button" data-id="${
                data.id
              }">show details</button>
              </div>
        `;
      }
    });
  }
  container.innerHTML = table;
}

// =================================================================================

let userAccount;

if (localStorage.getItem("user")) {
  userAccount = JSON.parse(localStorage.getItem("user"));
}
if (!userAccount) {
  header.innerHTML = `
    <div class="logo">crowfunding</div>
    <div class="search"><input type="text" onkeyup="searchData(this.value)"/></div>
    <div class="log">
      <a href="sign-in.html" class="sign-in">sign in</a>
      <a href="sign-up.html" class="sign-up">sign up</a>
    </div>
  `;
} else if (userAccount.role === "admin") {
  header.innerHTML = `
    <div class="logo">crowfunding</div>
    <div class="search" ><input type="text"/></div>
    <div class="log">
     <a href="Pledge.html" class="pledge">pledge</a>
    <a href="campagin.html" class="campaign">campaign</a>
    <a href="admin.html" class="admin">Dashboard</a>
      <a href="#" class="log-out">log out</a>
    </div>
  `;
} else if (userAccount.role === "user") {
  header.innerHTML = `
    <div class="logo">crowfunding</div>
    <div class="search"><input type="text"/></div>
    <div class="log">
    <a href="Pledge.html" class="pledge">pledge</a>
    <a href="campagin.html" class="campaign">campaign</a>
    <a href="#" class="log-out">log out</a>
    </div>
  `;
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("log-out")) {
    localStorage.removeItem("user");
    header.innerHTML = `
      <div class="logo">crowfunding</div>
      <div class="search"><input type="text"/></div>
      <div class="log">
        <a href="sign-in.html" class="sign-in">sign in</a>
        <a href="sign-up.html" class="sign-up">sign up</a>
      </div>`;

    location.reload();
  }
});

// ======================================

// search input

document.addEventListener("keyup", (e) => {
  if (e.target.parentElement.classList.contains("search")) {
    searchData(e.target.value.toLowerCase());
  }
});

// function show data in search
function searchData(value) {
  let table = "";
  arrData.forEach((item) => {
    if (
      item.title.toLowerCase().includes(value.toLowerCase()) &&
      item.isApproved == true
    ) {
      table += `
        <div class="box">
          <img src="${item.image}"  alt="${item.title}" />
          <div class="content">
            <h3>${item.title}</h3>
            <p class="description-box">${item.description}</p>
             <div class="details"><p class="end-date">${item.deadline}</p>
              <p class="pledge">total: ${item.pledgeAmount}</p>
                <p class="goals">${item.goal}</p>
                </div>
          </div>
          <div class="prog">
            <span style="width:${
              (item.pledgeAmount / item.goal) * 100
            }%"></span>
          </div>
          <button class="details-btn" type="button" data-id=${
            item.id
          }>show details</button>
        </div>
      `;
    }
  });
  container.innerHTML = table;
}

let tableDataUser = "";

console.log(arrData);

if (userAccount) {
  headOfSectionCampagin.innerHTML = `Your Campagin`;
  arrData.forEach((data) => {
    if (data.creatorId === userAccount.id) {
      if (true) {
        tableDataUser += `
                  <div class="box">
              <img src="${data.image}"  alt="${data.title}" />
              <div class="content">
                <h3>${data.title}</h3>
                <p class="description-box">${data.description}</p>
                 <div class="details">
                 <p class="end-date">end: ${data.deadline}</p>
                  <p class="pledge">total: ${data.pledgeAmount}</p>
                <p class="goals">goal: ${data.goal}</p>
                </div>
              <div class="prog">
                    <span style="width:${
                      (data.pledgeAmount / data.goal) * 100
                    }%"></span>
              </div>
              <div class="buttons">
                <button class="details-btn" type="button" data-id="${
                  data.id
                }">show details</button>
                <button class="update-btn" type="button" data-id="${
                  data.id
                }">update data</button>
                </div>
                </div>
                `;
      }
    }
  });

  userDataContainer.innerHTML = tableDataUser;
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("update-btn")) {
    localStorage.setItem("campagin-id", e.target.dataset.id);
    window.location.href = "update-data.html";
  }
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("details-btn")) {
    localStorage.setItem("campagin-id", e.target.dataset.id);
    window.location.href = "show-details.html";
  }
});

// ==================================

const hero = document.querySelector(".hero");
const images = [
  "/images/micheile-henderson-lZ_4nPFKcV8-unsplash.jpg",
  "/images/richard-ZfUmy6VqcSs-unsplash.jpg",
  "/images/towfiqu-barbhuiya-0ITvgXAU5Oo-unsplash.jpg",
];

let index = 0;

setInterval(() => {
  index = (index + 1) % images.length;
  hero.style.backgroundImage = `url(${images[index]})`;
}, 3000);

// ----------------------------------------------
