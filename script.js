let username="SIGN-IN";
document.getElementById("SIGN-IN").onclick=function(){
username=window.prompt("Enter your username");
window.alert("Login-successfull✔️");
document.getElementById("SIGN-IN").textContent=`${username}`;
}



let nameofuser;
let gmail_id;
let query;

document.getElementById("send").onclick = function() {

    // Read username from your page
    username = document.getElementById("SIGN-IN").innerText;  
    // or .innerHTML if it's a label or span

    if (username === "SIGN-IN") {
        window.alert("NOT SIGNED-IN! To ask queries please login");
    } 
    else {
        nameofuser = document.getElementById("name").value;
        gmail_id = document.getElementById("mail").value;
        
        if (gmail_id.endsWith("@gmail.com")) {
            query = document.getElementById("query").value;
            window.alert("Your query has been successfully sent!");
        } 
        else {
            window.alert("INVALID Gmail ID!");
        }
    }
}

