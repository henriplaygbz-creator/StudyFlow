// Importa o Model responsável pelas operações da tabela "materias"
import MateriaModel from "../model/MateriaModel.js";

// Importa a View responsável por exibir as matérias
import MateriasView from "../view/MateriasView.js";

// Classe responsável por controlar a página de matérias
class MateriasController {
  constructor() {
    // Cria uma instância do Model
    this.model = new MateriaModel();

    // Cria uma instância da View
    this.view = new MateriasView();

    // Carrega todas as matérias cadastradas
    this.carregar();

    // Evento do botão Salvar
    document
      .getElementById("btnSalvar")
      .addEventListener("click", () => this.salvar());
  }

  // Salva uma nova matéria
  async salvar() {
    // Obtém os dados do formulário
    const nome = document.getElementById("nome").value.trim();
    const cor = document.getElementById("cor").value;
    const icone = document.getElementById("icone").value;

    // Verifica se o nome foi informado
    if (!nome) {
      alert("Digite o nome da matéria.");
      return;
    }

    // Cria o objeto da matéria
    const materia = {
      nome,
      cor,
      icone,
    };

    // Salva no banco
    const resposta = await this.model.adicionar(materia);

    // Verifica se ocorreu erro
    if (resposta.error) {
      console.error(resposta.error);
      alert("Erro ao cadastrar a matéria.");
      return;
    }

    // Limpa os campos
    document.getElementById("nome").value = "";
    document.getElementById("cor").value = "#3b82f6";
    document.getElementById("icone").value = "📚";

    // Atualiza a lista
    this.carregar();
  }

  // Carrega todas as matérias cadastradas
  async carregar() {
    this.lista = await this.model.listar();

    // Caso não existam matérias
    if (!this.lista) {
      this.lista = [];
    }

    // Envia os dados para a View
    this.view.renderizar(this.lista);
  }

  // Exclui uma matéria
  async excluir(id) {
    // Solicita confirmação
    const confirmar = confirm("Deseja realmente excluir esta matéria?");

    if (!confirmar) {
      return;
    }

    // Exclui a matéria
    await this.model.excluir(id);

    // Atualiza a lista
    this.carregar();
  }
}

// Disponibiliza o Controller para os botões da página
window.controller = new MateriasController();
