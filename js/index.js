//! Recab section one
// let myHttp=new XMLHttpRequest()
// myHttp.open("GET","https://jsonplaceholder.typicode.com/posts")
// myHttp.send()
// myHttp.responseType="json"

// myHttp.addEventListener("load",function(){
//     if(myHttp.status>=200&&myHttp.status<300){
//         console.log(myHttp.response);
//     }
// })
// myHttp.addEventListener("error",function(){
//     console.log("erlr");
// })

//!  section two

// async function get(){
//     let res=await fetch(`https://jsonplaceholder.typicode.com/posts`)
//     if(res.ok){
//         let data=await res.json()
//         console.log("get",data);
//     }
// }
// async function det(){
//     let res=await fetch(`https://jsonplaceholder.typicode.com/comments`)
//     if(res.ok){
//         let data=await res.json()
//         console.log('det', data);
//     }
// }
// async function fet(){
//     let res=await fetch(`https://jsonplaceholder.typicode.com/todos`)
//     if(res.ok){
//         let data=await res.json()
//         console.log("fet",data);
//     }
// }

// (async function(){
//     await get()
// await det()
// await fet()
// })()

//! exambil
let rowData = document.getElementById("rowData");
// let selset = document.querySelector("select");
let modelDataShow = document.getElementById("modelDataShow");
let loding = document.querySelector(".loding");
let alertMsg = document.querySelector(".alert");
let myBtn=document.querySelector(".butt")
let myInput=document.querySelector(".inp")
let titleSearch=document.querySelector(".titleSearch")
getDataApi("pizza");
myBtn.addEventListener("click",function(){
  getDataApi("pizza");
  getDataApi(myInput.value)
  // console.log(myInput.value);
  titleSearch.innerHTML=`<h3 class="my-2 shadow  p-2 w-50 mx-auto ">${myInput.value}</h3>`
  myInput.value=null
})


// selset.addEventListener("change", function () {
//   console.log(selset.value);
//   getDataApi(selset.value);
// });


async function getDataApi(meals) {
  try {
    loding.classList.remove("d-none");
    alertMsg.classList.add("d-none");
    let res = await fetch(
      `https://forkify-api.herokuapp.com/api/search?q=${meals}`,
    );
    // if (res.ok) {
    let da = await res.json();
    data = da.recipes;
    // console.log(data);
    displayData(data);
    loding.classList.add("d-none");

    // }
  } catch (error) {
    alertMsg.classList.remove("d-none");
  }
}

function displayData(data) {
  let cartona = ``;
  for (let i = 0; i < data.length; i++) {
    cartona += `
        <div class="col " data-aos="flip-left">
            <div class="inner p-2 shadow rounded ">
                <div class="card text-center">
                    <img class="card-img-top" height="200px" src="${data[i].image_url}" alt="${data[i].title.split(" ", 2).join(" ")}" />
                    <div class="card-body">
                        <h2 class="card-title">${data[i].title.split(" ", 2).join(" ")}</h2>
                        <p class="">${data[i].publisher.split(" ", 5).join(" ")}</p>
                        <button onclick="showDetails(${data[i].recipe_id})" data-bs-toggle="modal" data-bs-target="#staticBackdrop" class="btn btn-outline-success w-100">Show Details</button>
                    </div>
                </div>
                
            </div>
        </div>
        `;
  }
  rowData.innerHTML = cartona;
}
async function showDetails(id) {
  try {
    loding.classList.remove("d-none");
    alertMsg.classList.add("d-none");

    let res = await fetch(
      `https://forkify-api.herokuapp.com/api/get?rId=${id}`,
    );

    // if (res.ok) {
    let da = await res.json();
    let data = da.recipe;

    modelDataShow.innerHTML = `
            <img src="${data.image_url}" height="300px" class="w-100" alt="${data.title}">
            <h4 class="pt-4">${data.title.split(" ", 2).join(" ")}</h4>
        `;

    let cartona = "";
    for (let i = 0; i < data.ingredients.length; i++) {
      cartona += `<li>${data.ingredients[i]}</li>`;
    }
    document.getElementById("ulData").innerHTML = cartona;
    // }
    loding.classList.add("d-none");
  } catch (error) {
    alertMsg.classList.remove("d-none");
  }
}
