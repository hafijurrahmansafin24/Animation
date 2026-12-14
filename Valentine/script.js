const flower = document.querySelector(".flower");

/* Create 8 petals in 3D */
for(let i = 0; i < 8; i++) {
    let petal = document.createElement("div");
    petal.className = "petal";
    petal.style.transform =
        `translate(-50%, -100%) rotate(${i * 45}deg)`;
    flower.appendChild(petal);
}

let center = document.createElement("div");
center.className = "center";
flower.appendChild(center);

/* Floating Hearts */
for(let i = 0; i < 25 ; i++) {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    document.body.appendChild(heart);
}

/* Show Personal Message */
function showMessage() {
    let name = document.getElementById("name").value;
    if(name === ""){
        alert("Please enter a name 💖");
        return;
    }
    document.getElementById("msg").innerHTML =
    `💖 ${name}, 💖 “You are the light of my heart, the smile of my soul and my eternal Valentine. <br> Every moment with you feels like an endless dream and I’ll cherish you forever.” 💖`;
    
    document.getElementById("music").play();
}

/* Click Burst Effect */
function burstEffect() {
    flower.style.boxShadow = "0 0 60px #ff99cc";
    setTimeout(() => {
        flower.style.boxShadow = "none";
    }, 500);
}
