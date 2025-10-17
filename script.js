const cartas = [
  { nome: 'Rei', img: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExemhuOGFndTkwN3BqajhocjB2eDc3enltdHo0cnRqZWt0OGF2cjBjdCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Diym3aZO1dHzO/giphy.gif' },
  { nome: 'Rei', img: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExemhuOGFndTkwN3BqajhocjB2eDc3enltdHo0cnRqZWt0OGF2cjBjdCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Diym3aZO1dHzO/giphy.gif' },
  { nome: 'css', img: 'CSS' },
  { nome: 'css', img: 'CSS' },
  // ... adicione mais 4 pares.
];

const botaoJogar = document.getElementById('jogar');

botaoJogar = document.addEventListener('click', criarTabuleiro);



criarTabuleiro();{
  cartas.sort(() => Math.random() - 0.5); 
    for(let i = 0; i < cartas.length ;i++){

     itemCarta = document.createElement('div'); 
        

    }
};
