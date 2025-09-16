let header = document.querySelector("header");
let container = document.querySelector(".all-data .container");
let user = JSON.parse(localStorage.getItem("user"));

if (user) {
  header.innerHTML = `
     <div class="logo">crowfunding</div>
    <div class="search"><input type="text" onkeyup="searchData(this.value)"/></div>
    <div class="name">${user.name}</div>
    <a href="index.html"><button>back to home</button></a>

  `;
} else {
  header.innerHTML = `
    <div class="logo">crowfunding</div>
    <div class="search"><input type="text" onkeyup="searchData(this.value)"/></div>
    <div class="name"></div>
    <a href="index.html"><button>back to home</button></a>

  `;
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("details-btn")) {
    localStorage.setItem("campagin-id", e.target.dataset.id);
    window.location.href = "show-details.html";
  }
});

let arrData = [];

(async () => {
  let data = await fetch("/campaigns");
  let res = await data.json();

  arrData = [...res];

  //   show data in container
  showData();
})();

showData();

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

// ===============================================

document.addEventListener("keyup", (e) => {
  if (e.target.parentElement.classList.contains("search")) {
    searchData(e.target.value.toLowerCase());
  }
});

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
                <p class="goals">${item.goal}</p>
                </div>
          </div>
          <div class="prog">
            <span></span>
          </div>
          <button class="details-btn" type="button" data-id=${item.id}>show details</button>
        </div>
      `;
    }
  });
  container.innerHTML = table;
}
