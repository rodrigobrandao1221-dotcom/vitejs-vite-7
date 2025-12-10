import api from './api';

class InstrutorService {
  async listar(filtros = {}) {
    return api.get('/instrutores', filtros);
  }

  async buscarPorId(id) {
    return api.get(`/instrutores/${id}`);
  }

  async salvar(instrutor) {
    const dados = {
      nome: instrutor.nome,
      email: instrutor.email,
      cpf: instrutor.cpf,
      data_nascimento: instrutor.dataNascimento,
      especialidades: instrutor.especialidades || [],
      endereco: instrutor.endereco,
      telefones: instrutor.telefones || []
    };

    return api.post('/instrutores', dados);
  }

  async atualizar(id, instrutor) {
    const dados = {
      nome: instrutor.nome,
      email: instrutor.email,
      cpf: instrutor.cpf,
      data_nascimento: instrutor.dataNascimento,
      especialidades: instrutor.especialidades || [],
      endereco: instrutor.endereco,
      telefones: instrutor.telefones || []
    };

    return api.put(`/instrutores/${id}`, dados);
  }

  async excluir(id) {
    return api.delete(`/instrutores/${id}`);
  }

  async buscarPorNome(nome) {
    return api.get('/instrutores', { nome });
  }
}

export default new InstrutorService();
