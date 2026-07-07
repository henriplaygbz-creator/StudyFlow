// Importa a conexão com o Supabase
import supabase from "../model/Supabase.js";

// Importa a View da página inicial
import HomeView from "../view/HomeView.js";

// Classe responsável por controlar a página inicial
class HomeController {
  constructor() {
    // Cria uma instância da View
    this.view = new HomeView();

    // Exibe o nome do sistema
    this.view.mostrarUsuario("StudyFlow");

    // Carrega as informações do Dashboard
    this.carregarDashboard();
  }

  // Carrega todas as informações do Dashboard
  async carregarDashboard() {
    // Busca todas as matérias cadastradas
    const { data: materias, error: erroMaterias } = await supabase
      .from("materias")
      .select("*");

    // Busca todas as tarefas cadastradas
    const { data: tarefas, error: erroTarefas } = await supabase
      .from("tarefas")
      .select("*");

    // Verifica se ocorreu algum erro
    if (erroMaterias || erroTarefas) {
      console.error(erroMaterias || erroTarefas);

      alert("Erro ao carregar o Dashboard.");

      return;
    }

    // Conta quantas tarefas foram concluídas
    const concluidas = tarefas.filter(
      (tarefa) => tarefa.status === "Concluída"
    ).length;

    // Calcula o percentual de progresso
    const progresso =
      tarefas.length === 0
        ? 0
        : Math.round((concluidas / tarefas.length) * 100);

    // Atualiza os cards
    this.view.atualizarMaterias(materias.length);

    this.view.atualizarTarefas(tarefas.length);

    this.view.atualizarProgresso(progresso);

    // Atualiza a lista de tarefas
    this.view.mostrarTarefas(tarefas);

    // Cria o gráfico
    new Chart(document.getElementById("grafico"), {
      type: "doughnut",

      data: {
        labels: ["Concluídas", "Pendentes"],

        datasets: [
          {
            data: [concluidas, tarefas.length - concluidas],
          },
        ],
      },
    });
  }
}

// Cria a instância do Controller
new HomeController();
