// Classe responsável por exibir as tarefas na tela
export default class TarefasView {
  // Renderiza todas as tarefas
  renderizar(lista) {
    // Obtém a div onde as tarefas serão exibidas
    const div = document.getElementById("lista");

    // Caso não existam tarefas cadastradas
    if (!lista || lista.length === 0) {
      div.innerHTML = `
              <p class="sem-registros">
                  Nenhuma tarefa cadastrada.
              </p>
          `;

      return;
    }

    // Variável que armazenará todo o HTML
    let html = "";

    // Percorre todas as tarefas
    lista.forEach((tarefa) => {
      html += `

              <div class="card">

                  <div>

                      <h3>${tarefa.titulo}</h3>

                      <p>${tarefa.descricao || "Sem descrição"}</p>

                      <p>
                          Prioridade:
                          <b>${tarefa.prioridade}</b>
                      </p>

                      <p>
                          Entrega:
                          ${tarefa.data_entrega || "-"}
                      </p>

                      <p>
                          Status:
                          <b>${tarefa.status}</b>
                      </p>

                  </div>

                  <div class="botoes">

                      <button
                          class="concluir"
                          onclick="controller.concluir('${tarefa.id}')">

                          ✔

                      </button>

                      <button
                          class="excluir"
                          onclick="controller.excluir('${tarefa.id}')">

                          🗑

                      </button>

                  </div>

              </div>

          `;
    });

    // Exibe todas as tarefas na página
    div.innerHTML = html;
  }
}
