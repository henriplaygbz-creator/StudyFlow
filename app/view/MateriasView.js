// Classe responsável por exibir as matérias na tela
export default class MateriasView {
  // Renderiza a lista de matérias
  renderizar(lista) {
    // Obtém a div onde as matérias serão exibidas
    const div = document.getElementById("listaMaterias");

    // Define a classe da lista
    div.className = "lista";

    // Caso não existam matérias cadastradas
    if (!lista || lista.length === 0) {
      div.innerHTML = `
              <p class="sem-registros">
                  Nenhuma matéria cadastrada.
              </p>
          `;

      return;
    }

    // Variável que armazenará todo o HTML
    let html = "";

    // Percorre todas as matérias
    lista.forEach((materia) => {
      html += `
              <div class="cardMateria">

                  <div
                      class="barra"
                      style="background:${materia.cor}">
                  </div>

                  <h2>${materia.icone} ${materia.nome}</h2>

                  <button
                      onclick="controller.excluir('${materia.id}')">
                      Excluir
                  </button>

              </div>
          `;
    });

    // Insere o HTML na página
    div.innerHTML = html;
  }
}
