let fila = JSON.parse(localStorage.getItem("fila")) || [];
 
function salvarFila() {
    localStorage.setItem("fila", JSON.stringify(fila));
}
 
function ordenarFila() {
    const prioridade = {
        "Vermelha": 1,
        "Amerela": 2,
        "Verde": 3
    };
 
    fila.sort((a, b) => prioridade[a.classificacao] - prioridade[b.classificacao]);
}
 
function atualizarFila() {
    const filaContainer = document.getElementById("fila");
    const contador = document.getElementById("container");
 
    filaContainer.innerHTML = "";
    contador.textContent = fila.length;
 
    ordenarFila();
 
    fila.forEach((paciente, index) => {
        const div = document.createElement("div");
 
        div.classList.add("paciente");
        div.classList.add(paciente.classificacao.toLowerCase());
 
        div.innerHTML = `
            <strong>${paciente.nome}</strong> (${paciente.idade} anos)<br>
            Sintoma: ${paciente.sintoma}<br>
            Prioridade: ${paciente.classificacao}<br>
            Chegada: ${paciente.horario}
            <br><br>
            <button onclick="editarPaciente(${index})">Editar</button>
            <button onclick="removerPaciente(${index})">Remover</button>
        `;
 
        filaContainer.appendChild(div);
    });
 
    salvarFila();
}
 
// CADASTRAR
function cadastrarPaciente() {
    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const sintoma = document.getElementById("sintoma").value;
    const classificacao = document.getElementById("classificado").value;
 
    if (!nome || !idade || !sintoma) {
        alert("Preencha todos os campos!");
        return;
    }
 
    const paciente = {
        nome,
        idade,
        sintoma,
        classificacao,
        horario: new Date().toLocaleTimeString()
    };
 
    fila.push(paciente);
 
    atualizarFila();
    limparCampos();
}
 
// EDITAR
function editarPaciente(index) {
    const paciente = fila[index];
 
    const novoNome = prompt("Novo nome:", paciente.nome);
    const novaIdade = prompt("Nova idade:", paciente.idade);
    const novoSintoma = prompt("Novo sintoma:", paciente.sintoma);
    const novaClassificacao = prompt("Classificação (Vermelha, Amerela, Verde):", paciente.classificacao);
 
    if (!novoNome || !novaIdade || !novoSintoma || !novaClassificacao) {
        alert("Edição cancelada ou inválida!");
        return;
    }
 
    fila[index] = {
        ...paciente,
        nome: novoNome,
        idade: novaIdade,
        sintoma: novoSintoma,
        classificacao: novaClassificacao
    };
 
    atualizarFila();
}
 
// REMOVER
function removerPaciente(index) {
    if (confirm("Deseja remover este paciente?")) {
        fila.splice(index, 1);
        atualizarFila();
    }
}
 
// CHAMAR PRÓXIMO
function chamarProximo() {
    if (fila.length === 0) {
        alert("Fila vazia!");
        return;
    }
 
    ordenarFila();
    const proximo = fila.shift();
 
    alert(`Chamando: ${proximo.nome} (${proximo.classificacao})`);
 
    atualizarFila();
}
 
// LIMPAR FILA
function limparCadastro() {
    if (confirm("Deseja limpar toda a fila?")) {
        fila = [];
        atualizarFila();
    }
}
 
// LIMPAR CAMPOS
function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("sintoma").value = "";
}
 
// INICIAR
atualizarFila();
 