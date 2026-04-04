const birthday_input = document.getElementById("birthday_input");
const btn_submit = document.getElementById("btn_submit");
const display = document.getElementById("display_result");
function get_age()
  {
    let value = birthday_input.value;
    if( value === "")
    {
       alert("Please enter your date of birth")
    }
    else
    {
      let result = calulate_age(value);
      display.innerHTML = `Your age is ${result} ${result > 1 ? "years" : "year"} old`;
    }
  }
function calulate_age(value_input)
  {
    let today_date = new Date(); // Present date
    let birth_date = new Date(value_input);
    let age =today_date.getFullYear() - birth_date.getFullYear();
    let month = today_date.getMonth() - birth_date.getMonth();
    if( month < 0 || (month === 0 && today_date.getDate() <birth_date.getDate()))
    {
      age--;
    } 
    return age;
  }
  btn_submit.addEventListener("click",get_age);













