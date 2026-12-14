function celebrate(){
    const name = document.getElementById("name").value;
    if(name === ""){
        alert("Please enter your name 🎁");
        return;
    }
    document.getElementById("wish").style.display = "block";
    document.getElementById("wish").innerHTML =
`🎉 Happy Birthday <b>${name}</b>! <br>
🌟 May your journey ahead be filled with success, peace and unforgettable moments! 🎂`;
    document.getElementById("music").play();
    startConfetti();
}

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pieces = [];

function startConfetti(){
    pieces = [];
    for(let i = 0; i < 200; i++) {
        pieces.push({
            x : Math.random() * canvas.width,
            y : Math.random() * canvas.height,
            r : Math.random() * 6 + 4,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`
        });
    }
    update();
}

function update(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.y += Math.random() * 3 + 1;
        if(p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(update);
}

document.getElementById("year").textContent = new Date().getFullYear();
