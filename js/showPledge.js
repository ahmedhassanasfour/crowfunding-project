let Content = document.querySelector(".right-side .content");
let user = JSON.parse(localStorage.getItem("user"));
let allData = JSON.parse(localStorage.getItem("data"));
let arrData = JSON.parse(localStorage.getItem("pledge")) || [];

(async () => {
  let data = await fetch("http://localhost:3000/pledges");
  let res = await data.json();

  arrData = [...res];
  localStorage.setItem("pledge", JSON.stringify(arrData));
})();

arrData.forEach((element) => {
  if (user.id === element.userId) {
    console.log(element);
  }
});

let table = "";
arrData.forEach((element) => {
  if (user.id === element.userId) {
    table += `
             <div class="box">
            <div><h4 class="name">id of campagin: ${element.campaginId}</h4></div>
            <p class="role">amout Of Pledge: ${element.amountOfPledge}</p>
            <p class="role">thank you for your donation</p>
          </div>
          `;
  }
  Content.innerHTML = table;
});
