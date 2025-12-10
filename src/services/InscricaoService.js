import api from './api';

class InscricaoService {
  async listar(filtros = {}) {
    return api.get('/inscricoes', filtros);
  }

  async buscarPorId(id) {
    return api.get(`/inscricoes/${id}`);
  }

  async salvar(inscricao) {
    const dados = {
      aluno_id: inscricao.alunoId,
      curso_id: inscricao.cursoId
    };

    return api.post('/inscricoes', dados);
  }

  async excluir(id) {
    return api.delete(`/inscricoes/${id}`);
  }

  async buscarPorAluno(alunoId) {
    return api.get('/inscricoes', { aluno_id: alunoId });
  }

  async buscarPorCurso(cursoId) {
    return api.get('/inscricoes', { curso_id: cursoId });
  }

  async gerarRelatorio() {
    return api.get('/inscricoes/relatorio');
  }
}

export default new InscricaoService();
