function submitbutton() {
    const email = document.getElementById('email').value.trim;
    const senha = document.getElementById('senha').value.trim;
    let emailteste = "miyapoggers@gmail.com"
    if(email == emailteste){
        alert("ja existe um usuario com este email");


    }
    else{
        alert("sucesso");


    }
}