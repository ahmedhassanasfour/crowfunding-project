let Content = document.querySelector(".right-side .content");
let user = JSON.parse(localStorage.getItem("user"));
let arrData = [];

(async () => {
  let data = await fetch("/pledges");
  let res = await data.json();

  arrData = [...res];
  // localStorage.setItem("pledge", JSON.stringify(arrData));

  arrData.forEach((element) => {
    if (user.id === element.userId) {
      let table = "";
      arrData.forEach((element) => {
        if (user.id === element.userId) {
          table += `
             <div class="box">
            <div><h4 class="name">title of campagin: ${element.titleOfCampagin}</h4></div>
            <p class="role">amout Of Pledge: ${element.amountOfPledge}</p>
            <p class="role">thank you for your donation</p>
          </div>
          `;
        }
        Content.innerHTML = table;
      });
    }
  });
})();
