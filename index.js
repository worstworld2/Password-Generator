let password = "";
let index = 0;
let characters = [
  "a","b","c","d","e","f","g","h","i","j","k","l","m",
  "n","o","p","q","r","s","t","u","v","w","x","y","z",
  "A","B","C","D","E","F","G","H","I","J","K","L","M",
  "N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "0","1","2","3","4","5","6","7","8","9",
  "!","@","#","$","%","^","&","*","(",")"
];
function generatePassword() {
    password = "";
    index = 0;
    for (let x = 0; x < 12; x++) {
        index = Math.floor(Math.random() * characters.length);
        password += characters[index];
    }
    return password;
}
document.getElementById("Generate").addEventListener("click", function() {
    let password = generatePassword();
    document.getElementById("passwordDisplay").textContent = password;
});