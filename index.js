let display = document.getElementById("display");
function total(value){
  display.value +=value;
}

function calculate(){
  try{
display.value = eval(display.value);
  }
  catch{
    display.valie="error";
  }
}


function cut(){
  display.value = " ";
}

function cencle(){
  display.value = display.value.slice(0,-1);
}


