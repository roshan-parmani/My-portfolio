const navButton = document.getElementById("nav-btn");
const itbtn = document.querySelector(".btn");
const link = document.getElementsByTagName("button");
const submit = document.getElementById("submit");

navButton.addEventListener("mouseover", () => {
  navButton.style.backgroundColor = "rgba(226, 216, 216, 1)";
});
navButton.addEventListener("mouseover", () => {
  navButton.style.scale = "1.05";
});
navButton.addEventListener("mouseout", () => {
  navButton.style.backgroundColor = "white";
  navButton.style.scale = "1";
});

// it button
itbtn.addEventListener("mouseover", () => {
  itbtn.style.backgroundColor = "rgba(65, 62, 62, 1)";
});
itbtn.addEventListener("mouseover", () => {
  itbtn.style.scale = "1.05";
});
itbtn.addEventListener("mouseout", () => {
  itbtn.style.backgroundColor = "rgba(37, 37, 37, 0.9)";
  itbtn.style.scale = "1";
});

// link scale increase

for (let btn of link) {
  btn.addEventListener("mouseover", () => {
    btn.style.scale = "1.1";
  });
  btn.addEventListener("mouseout", () => {
    btn.style.scale = "1";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-inp");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const phoneNum = document.getElementById("mob").value.trim();
    const email = document.getElementById("email").value.trim();
    const fname = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();

    if (fname === "" || email === "" || phoneNum === "") {
      window.alert("these fields are required so fill this properly");
      return;
    }

    if (phoneNum.length != 10) {
      window.alert("Please enter a Valid Phone Number");
      return;
    } else {
      window.alert("Form Submit Successfully");
    }

    form.reset();
  });
});
