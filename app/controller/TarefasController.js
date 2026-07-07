// Importa o Model responsável pelas operações com a tabela "tarefas"
import TarefaModel from "../model/TarefaModel.js";

// Importa a View responsável por exibir as tarefas na tela
import TarefasView from "../view/TarefasView.js";

// Classe responsável por controlar todas as ações da página de tarefas
class TarefasController {
  constructor() {
    // Cria uma instância do Model
    this.model = new TarefaModel();

    // Cria uma instância da View
    this.view = new TarefasView();

    // Carrega todas as tarefas cadastradas
    this.carregar();

    // Evento do botão Salvar
    document
      .getElementById("btnSalvar")
      .addEventListener("click", () => this.salvar());

    // Evento da pesquisa
    document
      .getElementById("pesquisa")
      .addEventListener("keyup", () => this.filtrar());
  }

  // Salva uma nova tarefa
  async salvar() {
    // Obtém os valores digitados pelo usuário
    const titulo = document.getElementById("titulo").value;
    const descricao = document.getElementById("descricao").value;
    const prioridade = document.getElementById("prioridade").value;
    const data = document.getElementById("data").value;

    // Verifica se o título foi informado
    if (!titulo.trim()) {
      alert("Digite o título da tarefa!");
      return;
    }

    // Cria o objeto que será enviado ao banco
    const tarefa = {
      titulo,
      descricao,
      prioridade,
      data_entrega: data,
      status: "Pendente",
    };

    // Salva a tarefa no banco
    const resposta = await this.model.adicionar(tarefa);

    // Verifica se ocorreu algum erro
    if (resposta.error) {
      console.error(resposta.error);
      alert("Erro ao salvar a tarefa.");
      return;
    }

    // Limpa os campos do formulário
    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("prioridade").value = "Baixa";
    document.getElementById("data").value = "";

    // Atualiza a lista de tarefas
    this.carregar();
  }

  // Carrega todas as tarefas cadastradas
  async carregar() {
    this.lista = await this.model.listar();

    // Caso não exista nenhuma tarefa
    if (!this.lista) {
      this.lista = [];
    }

    // Envia a lista para a View
    this.view.renderizar(this.lista);
  }

  // Exclui uma tarefa
  async excluir(id) {
    await this.model.excluir(id);

    this.carregar();
  }

  // Marca uma tarefa como concluída
  async concluir(id) {
    await this.model.concluir(id);

    this.carregar();
  }

  // Filtra as tarefas pelo título
  filtrar() {
    const texto = document.getElementById("pesquisa").value.toLowerCase();

    const resultado = this.lista.filter((tarefa) =>
      tarefa.titulo.toLowerCase().includes(texto)
    );

    this.view.renderizar(resultado);
  }
}

// Disponibiliza o Controller para os botões da View
window.controller = new TarefasController();
