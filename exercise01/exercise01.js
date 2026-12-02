let emailInput = document.querySelector("#email");
let passwordInput = document.querySelector("#password");
let comfirmPasswordInput = document.querySelector("#comfirmpassword");
let form = document.querySelector(".form")
let data = JSON.parse(localStorage.getItem("address")) || [];
let edone = document.querySelector(".edone");
let pdone = document.querySelector(".pdone");

emailInput.addEventListener("input",function(){
    edone.style.display = "none";
});
passwordInput.addEventListener("input",function(){
    pdone.style.display = "none";
});
comfirmPasswordInput.addEventListener("input",function(){
    pdone.style.display = "none";
});
 
form.addEventListener("submit",function(event){
    event.preventDefault();
    let email = emailInput.value.trim().toLowerCase();
    let password = passwordInput.value.trim();
    let comfirmPasswod= comfirmPasswordInput.value.trim();
    if(email === ""){
        emailInput.placeholder = "email không được bỏ trống";
        emailInput.focus();
        return;
    }
    if(password === ""){
        passwordInput.placeholder = "Mật khẩu không được bỏ trống";
        passwordInput.focus();
         return;
    }
    if(comfirmPasswod === ""){
        comfirmPasswordInput.placeholder = "Mật khẩu không được bỏ trống";
        comfirmPasswordInput.focus();
         return;
    }

     let emailCheck = data.some(function(addres){
        return addres.email.toLowerCase() === email;
     });
     if(emailCheck){
        edone.style.display = "block";
        return
     }
     if(password !== comfirmPasswod){
        pdone.style.display = "block";
        return
     }
     data.push({
        email: email,
        password: password,
     });
     localStorage.setItem("address",JSON.stringify(data));
     alert("Đăng ký thành công");
     form.reset();
     emailInput.focus();
    })
