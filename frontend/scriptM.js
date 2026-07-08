// document.getElementById("botaoListar").addEventListener("click", async (event) => {
//     const res = await fetch("http://localhost:3002/cursos");
//     const retorno = await res.json();
//     const lista = document.getElementById('lista');
//     lista.innerHTML = '';
//     retorno.forEach(curso => {
//         lista.innerHTML += `
//             <li>
//                 ${curso.id} - ${curso.nome}
//             </li>
//         `;
//     });
// });