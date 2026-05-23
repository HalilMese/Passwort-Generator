function generatePassword(){

const letters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

const numbers =
"0123456789";

const symbols =
"!@#$%^&*()_+";

let chars = letters;

if(
document.getElementById(
"numbers"
).checked
){

chars += numbers;
}

if(
document.getElementById(
"symbols"
).checked
){

chars += symbols;
}

let password = "";

for(let i = 0; i < 14; i++){

password += chars.charAt(

Math.floor(
Math.random() * chars.length
)

);

}

document.getElementById(
"password"
).value = password;

}

/* COPY */

function copyPassword(){

const password =
document.getElementById(
"password"
);

password.select();

password.setSelectionRange(
0,
99999
);

navigator.clipboard.writeText(
password.value
);

alert(
"Password copied 📋"
);

}

/* AUTO GENERATE */

generatePassword();

console.log(
"Password Generator loaded 🔐"
);
