import React, { useEffect, useState } from "react";
import { Table, Button, Space, Popconfirm, message, Input, Spin } from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import AlunoService from "../../services/AlunoService";

export default function ListaAlunos() {
  const navigate = useNavigate();
  const [dados, setDados] = useState([]);
  const [filtroNome, setFiltroNome] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    carregarLista();
  }, [filtroNome]);

  async function carregarLista() {
    setLoading(true);
    try {
      let lista;
      if (filtroNome.trim()) {
        lista = await AlunoService.buscarPorNome(filtroNome);
      } else {
        lista = await AlunoService.listar();
      }
      setDados(lista);
    } catch (error) {
      message.error("Erro ao carregar alunos!");
    } finally {
      setLoading(false);
    }
  }

  async function excluirAluno(id) {
    try {
      await AlunoService.excluir(id);
      message.success("Aluno excluído com sucesso!");
      carregarLista();
    } catch (error) {
      message.error("Erro ao excluir aluno!");
    }
  }

  const colunas = [
    {
      title: "Nome",
      dataIndex: "nome",
      key: "nome",
      sorter: (a, b) => a.nome.localeCompare(b.nome),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "CPF",
      dataIndex: "cpf",
      key: "cpf",
    },
    {
      title: "Matrícula",
      dataIndex: "matricula",
      key: "matricula",
    },
    {
      title: "Data Cadastro",
      dataIndex: "data_cadastro",
      key: "data_cadastro",
      render: (data) => new Date(data).toLocaleDateString("pt-BR"),
      sorter: (a, b) => new Date(a.data_cadastro) - new Date(b.data_cadastro),
    },
    {
      title: "Ações",
      key: "acoes",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            onClick={() => navigate(`/alunos/visualizar/${record._id}`)}
            title="Visualizar"
          />
          <Button
            icon={<EditOutlined />}
            onClick={() => navigate(`/alunos/editar/${record._id}`)}
            title="Editar"
          />
          <Popconfirm
            title="Deseja realmente excluir?"
            description="Esta ação não pode ser desfeita."
            onConfirm={() => excluirAluno(record._id)}
          >
            <Button danger icon={<DeleteOutlined />} title="Excluir" />
          </Popconfirm>
        </Space>
      ),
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
          marginBottom: 20,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <h2 style={{ margin: 0 }}>Alunos</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/alunos/cadastrar")}
        >
          Novo Aluno
        </Button>
      </div>

      <Space style={{ marginBottom: 20, width: "100%", flexWrap: "wrap" }}>
        <Input
          placeholder="Filtrar por nome"
          value={filtroNome}
          onChange={(e) => setFiltroNome(e.target.value)}
          allowClear
          style={{ width: 300, maxWidth: "100%" }}
        />
        <Button type="primary" onClick={carregarLista}>
          Atualizar
        </Button>
      </Space>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <Table
          dataSource={dados}
          columns={colunas}
          rowKey="_id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 800 }}
        />
      )}
    </div>
  );
}
