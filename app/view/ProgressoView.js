// Classe responsável por exibir as informações de progresso
export default class ProgressoView {
  // Renderiza todas as informações da página
  renderizar(lista) {
    // Caso não exista nenhuma tarefa
    if (!lista) {
      lista = [];
    }

    // Calcula as tarefas concluídas
    const concluidas = lista.filter(
      (tarefa) => tarefa.status === "Concluída"
    ).length;

    // Calcula as tarefas pendentes
    const pendentes = lista.length - concluidas;

    // Calcula o XP do usuário
    const xp = concluidas * 10;

    // Atualiza os cards
    document.getElementById("concluidas").innerHTML = concluidas;

    document.getElementById("pendentes").innerHTML = pendentes;

    document.getElementById("xp").innerHTML = xp + " XP";

    // Calcula a porcentagem da barra
    const porcentagem =
      lista.length === 0 ? 0 : (concluidas / lista.length) * 100;

    // Atualiza a barra de progresso
    document.getElementById("barraInterna").style.width = porcentagem + "%";

    // Define o nível do usuário
    let nivel = "Iniciante";

    if (xp >= 100) {
      nivel = "Intermediário";
    }

    if (xp >= 300) {
      nivel = "Avançado";
    }

    if (xp >= 600) {
      nivel = "Especialista";
    }

    // Atualiza o nível
    document.getElementById("nivel").innerHTML = "Nível - " + nivel;

    // Remove o gráfico anterior, caso exista
    if (this.grafico) {
      this.grafico.destroy();
    }

    // Cria o gráfico
    this.grafico = new Chart(
      document.getElementById("grafico"),

      {
        type: "doughnut",

        data: {
          labels: ["Concluídas", "Pendentes"],

          datasets: [
            {
              data: [concluidas, pendentes],
            },
          ],
        },
      }
    );
  }
}
