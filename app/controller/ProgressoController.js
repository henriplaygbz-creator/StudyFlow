// Importa o Model responsável pelos cálculos e consultas de progresso
import ProgressoModel from "../model/ProgressoModel.js";

// Importa a View responsável por exibir o progresso na tela
import ProgressoView from "../view/ProgressoView.js";

// Classe responsável por controlar a página de progresso
class ProgressoController {
  constructor() {
    // Cria uma instância do Model
    this.model = new ProgressoModel();

    // Cria uma instância da View
    this.view = new ProgressoView();

    // Carrega os dados da página
    this.carregar();
  }

  // Carrega as informações de progresso
  async carregar() {
    // Busca todas as tarefas cadastradas
    const lista = await this.model.carregar();

    // Caso não exista nenhuma tarefa
    if (!lista) {
      this.view.renderizar([]);
      return;
    }

    // Envia os dados para a View
    this.view.renderizar(lista);
  }
}

// Cria a instância do Controller
new ProgressoController();
