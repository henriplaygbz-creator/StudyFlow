// Importa a conexão com o Supabase
import supabase from "./Supabase.js";

// Classe responsável pelas consultas da página de progresso
export default class ProgressoModel {
  // Carrega todas as tarefas cadastradas
  async carregar() {
    // Consulta todas as tarefas ordenadas pela data de entrega
    const { data, error } = await supabase
      .from("tarefas")
      .select("*")
      .order("data_entrega", { ascending: true });

    // Verifica se ocorreu algum erro
    if (error) {
      console.error("Erro ao carregar o progresso:", error);
      return [];
    }

    // Retorna as tarefas encontradas
    return data;
  }
}
