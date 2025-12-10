import api from './api';

class AlunoService {
  async listar(filtros = {}) {
    return api.get('/alunos', filtros);
  }

  async buscarPorId(id) {
    return api.get(`/alunos/${id}`);
  }

  async salvar(aluno) {
    const dados = {
      nome: aluno.nome,
      email: aluno.email,
      cpf: aluno.cpf,
      data_nascimento: aluno.dataNascimento,
      endereco: aluno.endereco,
      telefones: aluno.telefones || []
    };

    return api.post('/alunos', dados);
  }

  async atualizar(id, aluno) {
    const dados = {
      nome: aluno.nome,
      email: aluno.email,
      cpf: aluno.cpf,
      data_nascimento: aluno.dataNascimento,
      endereco: aluno.endereco,
      telefones: aluno.telefones || []
    };

    return api.put(`/alunos/${id}`, dados);
  }

  async excluir(id) {
    return api.delete(`/alunos/${id}`);
  }

  async buscarPorNome(nome) {
    return api.get('/alunos', { nome });
  }
}

export default new AlunoService();
