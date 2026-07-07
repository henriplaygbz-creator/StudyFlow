// Importa a conexão com o Supabase
import supabase from "./Supabase.js";

// Classe responsável pelas operações da tabela "materias"
export default class MateriaModel {
  // Lista todas as matérias cadastradas
  async listar() {
    // Consulta todas as matérias ordenadas pelo nome
    const { data, error } = await supabase
      .from("materias")
      .select("*")
      .order("nome", { ascending: true });

    // Verifica se ocorreu erro
    if (error) {
      console.error("Erro ao listar matérias:", error);
      return [];
    }

    // Retorna a lista de matérias
    return data;
  }

  // Adiciona uma nova matéria
  async adicionar(materia) {
    // Insere a matéria no banco
    const { data, error } = await supabase.from("materias").insert(materia);

    // Retorna o resultado da operação
    return { data, error };
  }

  // Exclui uma matéria
  async excluir(id) {
    // Remove a matéria pelo ID
    const { data, error } = await supabase
      .from("materias")
      .delete()
      .eq("id", id);

    // Retorna o resultado da operação
    return { data, error };
  }
}
