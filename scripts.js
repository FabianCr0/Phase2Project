// Show or hide the menu when the button is clicked
var button = document.getElementById("menu");
var verticalbar = document.getElementById("verticalbar");

//When menu button is clicked begin this script
button.onclick = function () {
  //If the menu is shown already then hide it
  if (verticalbar.style.display === "block") {
    verticalbar.style.display = "none";
    //Else if the menu is not shown then show it by chagning the display to block
  } else {
    verticalbar.style.display = "block";
  }
};