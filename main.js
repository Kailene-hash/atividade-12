console.log('Olá mundo!');
// Círculo que se move aleatoriamente pela tela*
// Garante que o <body> exista, caso a página esteja vazia
if (!document.body) {
  document.documentElement.appendChild(document.createElement("body"));
}

// Estilizar o body com fundo escuro
document.body.style.margin = "0";
document.body.style.backgroundColor = "#111";
document.body.style.overflow = "hidden";

// Criar um círculo
const circle = document.createElement("div");
circle.style.width = "100px";
circle.style.height = "100px";
circle.style.borderRadius = "50%";
circle.style.background = "linear-gradient(45deg, #f06, #0ff)";
circle.style.position = "absolute";
circle.style.left = "0px";
circle.style.top = "0px";
circle.style.transition = "all 0.5s ease";
document.body.appendChild(circle);

// Função para mover o círculo para uma posição aleatória
function moverCirculo() {
  const maxX = window.innerWidth - 100;
  const maxY = window.innerHeight - 100;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;
  circle.style.left = `${x}px`;
  circle.style.top = `${y}px`;
}

// Mover o círculo a cada 1 segundo
setInterval(moverCirculo, 1000);
