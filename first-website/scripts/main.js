const myImage = document.querySelector("img");
myImage.addEventListener("click", () => {
  // adds an event listener
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/mudkip.png") {
    myImage.setAttribute("src", "images/mudkip-2.webp");
  } else {
    myImage.setAttribute("src", "images/mudkip.png");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla is cool, ${myName}`;
  }
}

// Web Storage API allows us to store data in the browser and retrieve it later

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Mudkip is cool, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
