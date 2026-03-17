const fname = document.querySelector(".First_Name");
const Lname = document.querySelector(".Last_Name");
const email = document.querySelector(".Email");
const pass1 = document.querySelector(".Password");
const pass2 = document.querySelector(".Password1");
const submit = document.querySelector(".submit");

function show_Sucess(input) {
  const x = input.parentElement;
  x.className = "content_container success";

}
function show_Error(input, message) {
  const x = input.parentElement;
  x.className = "content_container error";
  x.querySelector("p").innerText=message;
}

submit.addEventListener("click", function (e) {
e.preventDefault();
  const arr = [fname, Lname, email, pass1, pass2];
  let i;
  for (i = 0; i < arr.length; i++) {
    if (arr[i].value.trim() == "") {
      show_Error(arr[i], `${arr[i].id} is required`);
    } else {
      show_Sucess(arr[i]);
    }
  }
});
