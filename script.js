function calcular() {
    const inputData = document.getElementById("idata").value;
    const res = document.getElementById("res");

    if (!inputData) {
        res.innerHTML = "<p class='res'>Por favor, insira sua data de nascimento!</p>";
        return;
    }

    const hoje = new Date();
    const nascimento = new Date(inputData);

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    // Verifica se já fez aniversário neste ano
    const aniversarioEsteAno = new Date(hoje.getFullYear(), nascimento.getMonth(), nascimento.getDate());

    if (hoje < aniversarioEsteAno) {
        idade--; // ainda não fez aniversário
        res.innerHTML = `<p class='res'>Você tem ${idade} anos e ainda vai completar ${idade + 1} anos em ${hoje.getFullYear()}.</p>`;
    } else if (hoje.toDateString() === aniversarioEsteAno.toDateString()) {
        res.innerHTML = `<p class='res'>Parabéns! Hoje você está completando ${idade} anos 🎉</p>`;
    } else {
        res.innerHTML = `<p class='res'>Você tem ${idade} anos e já completou aniversário em ${hoje.getFullYear()}.</p>`;
    }
}
