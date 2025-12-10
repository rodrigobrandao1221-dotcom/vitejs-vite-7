import api from './api';

class CursoService {
  async listar(filtros = {}) {
    return api.get('/cursos', filtros);
  }

  async buscarPorId(id) {
    return api.get(`/cursos/${id}`);
  }

  async salvar(curso) {
    const dados = {
      titulo: curso.titulo,
      descricao: curso.descricao,
      carga_horaria: curso.cargaHoraria,
      instrutor_id: curso.instrutorId
    };

    return api.post('/cursos', dados);
  }

  async atualizar(id, curso) {
    const dados = {
      titulo: curso.titulo,
      descricao: curso.descricao,
      carga_horaria: curso.cargaHoraria,
      instrutor_id: curso.instrutorId
    };

    return api.put(`/cursos/${id}`, dados);
  }

  async excluir(id) {
    return api.delete(`/cursos/${id}`);
  }

  async buscarPorTitulo(titulo) {
    return api.get('/cursos', { titulo });
  }

  async buscarPorInstrutor(instrutorId) {
    return api.get('/cursos', { instrutor_id: instrutorId });
  }
}

export default new CursoService();
