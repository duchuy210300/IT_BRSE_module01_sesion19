let emailInput = document.querySelector("#email");
let passwordInput = document.querySelector("#password");
let form = document.querySelector(".form")
let data = JSON.parse(localStorage.getItem("address")) || [];
let showPassword = document.querySelector("#showPassword");
let remember = document.querySelector("#remember");
let edone = document.querySelector(".edone");
let pdone = document.querySelector(".pdone");

emailInput.addEventListener("input",function(){
    edone.style.display = "none";
});
passwordInput.addEventListener("input",function(){
    pdone.style.display = "none";
});
 
showPassword.addEventListener("click", function(){
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
        showPassword.textContent = "Ẩn mật khẩu";
    } else {
        passwordInput.type = "password";
        showPassword.textContent = "Hiện mật khẩu";
    }
});

form.addEventListener("submit",function(event){
    event.preventDefault();
    let email = emailInput.value.trim().toLowerCase();
    let password = passwordInput.value;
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
     let emailCheck = data.find(function(addres){
        return addres.email.toLowerCase() === email;
     });
     if(!emailCheck){
        edone.style.display = "block";
        return
     }
     if(emailCheck.password !== password){
        pdone.style.display = "block";
        passwordInput.focus();
        return;

     }
     localStorage.setItem("address",JSON.stringify(data));
     alert("Đăng nhập thành công");
     form.reset();
     window.location.href = "none"
     });

    
