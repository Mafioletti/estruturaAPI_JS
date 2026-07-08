async function listarCursos() {
    const res = await fetch("http://localhost:3023/cursos");
    const retorno = await res.json();
    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    retorno.forEach(curso => {
        lista.innerHTML += `
            <li>
                ${curso.id} - ${curso.nome}
            </li>
        `;
    });
}