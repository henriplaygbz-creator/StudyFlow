// Importa a conexão com o Supabase
import supabase from "./Supabase.js";

// Classe responsável pelas operações da tabela "tarefas"
export default class TarefaModel {
  // Lista todas as tarefas cadastradas
  async listar() {
    // Consulta todas as tarefas ordenadas pela data de entrega
    const { data, error } = await supabase
      .from("tarefas")
      .select("*")
      .order("data_entrega", { ascending: true });

    // Verifica se ocorreu erro
    if (error) {
      console.error("Erro ao listar tarefas:", error);
      return [];
    }

    // Retorna a lista de tarefas
    return data;
  }

  // Adiciona uma nova tarefa
  async adicionar(tarefa) {
    // Insere a tarefa no banco
    const { data, error } = await supabase.from("tarefas").insert(tarefa);

    // Retorna o resultado da operação
    return { data, error };
  }

  // Exclui uma tarefa
  async excluir(id) {
    // Remove a tarefa pelo ID
    const { data, error } = await supabase
      .from("tarefas")
      .delete()
      .eq("id", id);

    // Retorna o resultado da operação
    return { data, error };
  }

  // Marca uma tarefa como concluída
  async concluir(id) {
    // Atualiza o status da tarefa
    const { data, error } = await supabase
      .from("tarefas")
      .update({
        status: "Concluída",
      })
      .eq("id", id);

    // Retorna o resultado da operação
    return { data, error };
  }
}
