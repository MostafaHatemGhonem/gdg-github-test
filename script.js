// // // const heading = window.document.querySelector("h1");
// // // heading.textContent = "Welcome";

// // // // window.console.log(window);
// // // // // console.log(window.document);

// // // // console.log(window.document === document);

// // // // window.alert("hello");

// // console.log(navigator.languages);

// // if (navigator.language.startsWith("en")) {
// //   console.log("english user");
// // } else {
// //   console.log("Other language");
// // }

// // window.addEventListener("online", () => {
// //   console.log("connect");
// // });

// // window.addEventListener("offline", () => {
// //   document.body.textContent = "you offline";
// //   console.log("offline");
// // });

// // navigator.onLine === true
// // '

// // '

// navigator.clipboard.writeText("hello javascript");

// const copyBtn = document.querySelector("#copybtn");

// copyBtn.addEventListener("click", async () => {
//   try {
//     await navigator.clipboard.writeText("welcome To JavaScript");
//     alert("copied");
//   } catch (error) {
//     console.log(error);
//   }
// });

// const result = window.matchMedia("(max-width:786px");

// console.log(result.matches);

// result.addEventListener("change", (event) => {
//   console.log(event.matches);
// });

// const age = prompt("enter your age");
// console.log(typeof age);

// console.log("start");

// const timerid = setTimeout(() => {
//   console.log("Middle");
// }, 2000);

// clearTimeout(timerid);

// console.log("End");

// let count = 0;
// const timer = setInterval(() => {
//   count++;
//   console.log(count);
// }, 1000);
// clearInterval(timer);

// setInterval(() => {
//   console.log("hello");
// }, 1000);

// setInterval(() => {
//   console.log("hello");
// }, 1000);

// const parms = new URLSearchParams(location.search);

// parms.get("catagpry");

// const page = Number(parms.get(page) ?? 1);

// parms.set("color", "red");
// parms.delete()

// localStorage.setItem("theme", "dark");
// sessionStorage.setItem("username", "Mostafa");

localStorage.setItem("dark", false);

// const darkMode = localStorage.getItem('dark')

// if (darkMode) { // "false"
//     console.log("dark mode enabled");
// }

// const darkMode = localStorage.getItem("dark") === "true";

// if (darkMode) {
//   console.log("dark mode enabled");
// } else {
//   console.log("dark mode disabled");
// }

// const userJson = JSON.stringify(cart);
// console.log(userJson);

// const user = JSON.parse(userJson);

// localStorage.setItem("cart", cart);

const cart = [
  {
    name: "pen",
    q: 2,
  },
];

localStorage.setItem("cart", JSON.stringify(cart));

const saved = JSON.parse(localStorage.getItem("cart"));
console.log(saved[0].name);


