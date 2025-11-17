const canvas = document.getElementById('meuCanvas');
const ctx = canvas.getContext('2d');
    
// Desenhar um retângulo
ctx.fillStyle = '#FF0000';
ctx.fillRect(50, 50, 200, 100);
    
// Desenhar um círculo
ctx.beginPath();
ctx.arc(400, 300, 50, 0, Math.PI * 2);
ctx.fillStyle = '#0000FF';
ctx.fill();
ctx.closePath();

// Gradiente linear
const gradiente = ctx.createLinearGradient(0, 0, 200, 0);
gradiente.addColorStop(0, '#ff7675');
gradiente.addColorStop(1, '#74b9ff');
ctx.fillStyle = gradiente;
ctx.fillRect(50, 350, 200, 100);

// Texto estilizado
ctx.font = '30px Arial';
ctx.fillStyle = '#2d3436';
ctx.fillText('HTML5 Canvas', 300, 400);



function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Desenhar elementos animados
    const tempo = Date.now() * 0.002;
    const x = Math.cos(tempo) * 100 + 200;
    const y = Math.sin(tempo) * 50 + 150;
    
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, 2 * Math.PI);
    ctx.fillStyle = '#e74c3c';
    ctx.fill();
    
    requestAnimationFrame(animar);
    }
animar();





