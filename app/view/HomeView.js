// Classe responsável por atualizar os elementos da página inicial
export default class HomeView {
  // Exibe o nome do usuário
  mostrarUsuario(nome) {
    document.getElementById("saudacao").innerHTML = ` ${nome}!`;
  }

  // Atualiza o total de matérias
  atualizarMaterias(total) {
    document.getElementById("totalMaterias").innerHTML = total;
  }

  // Atualiza o total de tarefas
  atualizarTarefas(total) {
    document.getElementById("totalTarefas").innerHTML = total;
  }

  // Atualiza a porcentagem de progresso
  atualizarProgresso(progresso) {
    document.getElementById("progresso").innerHTML = progresso + "%";
  }

  // Exibe a lista de tarefas
  mostrarTarefas(tarefas) {
    const lista = document.getElementById("tarefasHoje");

    if (tarefas.length === 0) {
      lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
      return;
    }

    lista.innerHTML = tarefas
      .map(
        (tarefa) => `
                <p>
                    • <strong>${tarefa.titulo}</strong>
                    (${tarefa.status})
                </p>
            `
      )
      .join("");
  }
}
