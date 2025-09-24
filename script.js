// restore the html button in the variable "numberInput" to have the placeholder
// "possible number"
numberInput.placeholder = "possible number";
console.dir(numberInput);

// restore the html element in the variable "calculateHighestSalaries" to have the button text
// "Calculate highest salary"
calculateHighestSalaries.children[1].children[0].innerText =
  "Calculate highest salary";
console.dir(calculateHighestSalaries);

// change the salaries which have the value "-999999" to "12823" by accessing the html element
// in the variable "salaryList"
salaryList.children[9].children[1].innerText = "12823";
salaryList.children[2].children[1].innerText = "12823";
salaryList.children[5].children[1].innerText = "12823";
console.dir(salaryList);

// restore the html element in the variable "employeeList" to have the button with the text
// "Find all matching inputs" and "btn-primary" bootstrap design.
let buton = employeeList.children[2];
buton.children[0].innerText = "Find all matching inputs";
buton.children[0].style = "";
// buton.children[0].style.backgroundColor = "#0275d8";
// buton.children[0].style.color = "white";
console.dir(employeeList);

// restore the html element in the variable "employeeList" to contain employee names from
// originalEmployeeData.
console.dir(employeeList);
let originalEmployeeData = [
  "John Smith",
  "Phyllis Duncan",
  "Alexandra Cummings",
  "Ruth Martin",
  "Charissa Kinney",
  "Jared Noel",
  "Mark Osborne",
  "Andrew Johnson",
  "Macy Massey",
  "David Mcdonald",
];
let newList = employeeList.children[0].children;
for (i = 0; i < newList.length; i++) {
  newList[i].innerText = originalEmployeeData[i];
}

// restore the html element in the variable "salariesInput" to have the original html code
// contained in the div with the id "employeeList" from "index.html".
// After restoring the button with the text "Sum salaries" restore it's click functionality
// to execute the function "sumSalaries".
console.dir(salariesInput);
salariesInput.children[0].style.display = "none";
salariesInput.innerHTML =
  '<div class="p-3"><input type="number" id="number-1"placeholder="salary 1" class="form-control" value="0"/></div><div class="p-3"><input type="number"id="number-2"placeholder="salary 2"class="form-control"value="0"/></div><div class="p-3"><input type="number"id="number-3"placeholder="salary 3"class="form-control"value="0"/></div><div class="p-3"><input type="number"id="number-4"placeholder="salary 4"class="form-control"value="0"/></div><div class="p-3"><input type="number"id="number-5"placeholder="salary 5"class="form-control"value="0"/></div><div class="p-3"><button id="compute-number-sum" class="btn btn-primary"onclick="sumSalaries()">Sum salaries</button></div><div class="p-3" id="number-sum"></div>';

function sumSalaries() {
  let sum = 0;

  for (let i = 1; i <= 5; i++) {
    let salary = document.ElementById("number-" + i).value;

    sum = sum + parseInt(salary);
  }

  document.ElementById("number-sum").innerText = sum;
}
