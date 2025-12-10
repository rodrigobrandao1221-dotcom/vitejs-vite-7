import React, { useEffect, useState } from "react";
import { Card, Table, Spin, message, Button, Tag, Select, Input, Space } from "antd";
import { ReloadOutlined, BarChartOutlined, FilterOutlined } from "@ant-design/icons";
import InscricaoService from "../../services/InscricaoService";
import CursoService from "../../services/CursoService";

export default function RelatorioInscricoes() {
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState([]);
  const [dadosFiltrados, setDadosFiltrados] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [filtroAluno, setFiltroAluno] = useState("");
  const [filtroCurso, setFiltroCurso] = useState("");
  const [estatisticas, setEstatisticas] = useState({
    totalInscricoes: 0,
    totalCursos: 0,
    mediaInscricoesPorCurso: 0,
  });

  useEffect(() => {
    carregarDados();
  }, []);

  useEffect(() => {
    aplicarFiltros();
  }, [filtroAluno, filtroCurso, dados]);

  async function carregarDados() {
    setLoading(true);
    try {
      const [relatorio, listaCursos] = await Promise.all([
        InscricaoService.gerarRelatorio(),
        CursoService.listar()
      ]);

      setDados(relatorio);
      setCursos(listaCursos);
      calcularEstatisticas(relatorio);
    } catch (error) {
      console.error("Erro ao carregar relatório:", error);
      message.error("Erro ao carregar relatório!");
    } finally {
      setLoading(false);
    }
  }

  function aplicarFiltros() {
    let dadosTemp = [...dados];

    if (filtroCurso) {
      dadosTemp = dadosTemp.filter(item => item.curso_id === filtroCurso);
    }

    if (filtroAluno.trim()) {
      const alunoLower = filtroAluno.toLowerCase();
      dadosTemp = dadosTemp.map(curso => ({
        ...curso,
        alunos: curso.alunos.filter(aluno =>
          aluno.nome.toLowerCase().includes(alunoLower)
        )
      })).filter(curso => curso.alunos.length > 0);
    }

    setDadosFiltrados(dadosTemp);
    calcularEstatisticas(dadosTemp);
  }

  function calcularEstatisticas(relatorio) {
    const totalInscricoes = relatorio.reduce(
      (acc, item) => acc + item.total_inscricoes,
      0
    );
    const totalCursos = relatorio.length;
    const mediaInscricoesPorCurso =
      totalCursos > 0 ? (totalInscricoes / totalCursos).toFixed(2) : 0;

    setEstatisticas({
      totalInscricoes,
      totalCursos,
      mediaInscricoesPorCurso,
    });
  }

  function limparFiltros() {
    setFiltroAluno("");
    setFiltroCurso("");
  }

  const colunasAlunos = [
    {
      title: "Aluno",
      dataIndex: "nome",
      key: "nome",
    },
    {
      title: "Matrícula",
      dataIndex: "matricula",
      key: "matricula",
    },
    {
      title: "Data Inscrição",
      dataIndex: "data_inscricao",
      key: "data_inscricao",
      render: (data) => new Date(data).toLocaleDateString("pt-BR"),
    },
  ];

  const colunasCursos = [
    {
      title: "Curso",
      dataIndex: "curso_titulo",
      key: "curso_titulo",
      render: (titulo, record) => (
        <div>
          <strong>{titulo}</strong>
          <br />
          <small style={{ color: "#666" }}>
            Instrutor: {record.instrutor_nome}
          </small>
        </div>
      ),
    },
    {
      title: "Total de Inscrições",
      dataIndex: "total_inscricoes",
      key: "total_inscricoes",
      align: "center",
      render: (total) => <Tag color="blue">{total}</Tag>,
      sorter: (a, b) => a.total_inscricoes - b.total_inscricoes,
    },
  ];

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "24px auto",
        background: "#fff",
        padding: 24,
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <h2 style={{ margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
          <BarChartOutlined />
          <span style={{ fontSize: "clamp(1.2rem, 3vw, 1.5rem)" }}>
            Relatório de Inscrições
          </span>
        </h2>
        <Button
          type="primary"
          icon={<ReloadOutlined />}
          onClick={carregarDados}
          loading={loading}
        >
          Atualizar
        </Button>
      </div>

      <Card
        title={<span><FilterOutlined /> Filtros</span>}
        size="small"
        style={{ marginBottom: 24 }}
      >
        <Space direction="vertical" style={{ width: "100%" }} size="middle">
          <Space wrap style={{ width: "100%" }}>
            <Select
              placeholder="Filtrar por curso"
              value={filtroCurso || undefined}
              onChange={setFiltroCurso}
              allowClear
              style={{ minWidth: 250, maxWidth: "100%" }}
              showSearch
              optionFilterProp="children"
            >
              {cursos.map(curso => (
                <Select.Option key={curso._id} value={curso._id}>
                  {curso.titulo}
                </Select.Option>
              ))}
            </Select>
            <Input
              placeholder="Filtrar por nome do aluno"
              value={filtroAluno}
              onChange={(e) => setFiltroAluno(e.target.value)}
              allowClear
              style={{ minWidth: 250, maxWidth: "100%" }}
            />
            <Button onClick={limparFiltros}>Limpar Filtros</Button>
          </Space>
        </Space>
      </Card>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <Card>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)", fontWeight: "bold", color: "#1890ff" }}>
              {estatisticas.totalInscricoes}
            </div>
            <div style={{ color: "#666", fontSize: "clamp(0.8rem, 2vw, 1rem)" }}>
              Total de Inscrições
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)", fontWeight: "bold", color: "#52c41a" }}>
              {estatisticas.totalCursos}
            </div>
            <div style={{ color: "#666", fontSize: "clamp(0.8rem, 2vw, 1rem)" }}>
              Cursos com Inscrições
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)", fontWeight: "bold", color: "#faad14" }}>
              {estatisticas.mediaInscricoesPorCurso}
            </div>
            <div style={{ color: "#666", fontSize: "clamp(0.8rem, 2vw, 1rem)" }}>
              Média por Curso
            </div>
          </div>
        </Card>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <Table
          dataSource={dadosFiltrados}
          columns={colunasCursos}
          rowKey="curso_id"
          pagination={{ pageSize: 10, responsive: true }}
          scroll={{ x: 600 }}
          expandable={{
            expandedRowRender: (record) => (
              <div style={{ padding: "16px", background: "#fafafa" }}>
                <h4>Alunos Inscritos:</h4>
                {record.alunos.length > 0 ? (
                  <Table
                    dataSource={record.alunos}
                    columns={colunasAlunos}
                    rowKey="matricula"
                    pagination={false}
                    size="small"
                    scroll={{ x: 400 }}
                  />
                ) : (
                  <p>Nenhum aluno inscrito</p>
                )}
              </div>
            ),
            rowExpandable: (record) => record.alunos.length > 0,
          }}
        />
      )}

      {!loading && dadosFiltrados.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 0", color: "#999" }}>
          <p>Nenhuma inscrição encontrada com os filtros aplicados.</p>
          {(filtroAluno || filtroCurso) && (
            <Button type="link" onClick={limparFiltros}>
              Limpar filtros para ver todas as inscrições
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
