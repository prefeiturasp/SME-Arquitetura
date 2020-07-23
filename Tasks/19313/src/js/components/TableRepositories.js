import React, { Component } from "react";
import Padding from "./Padding";
import GithubService from "../services/GithubService";

import { 
  Table,
  TextField,
  Button,
  Tag,
  Select,
  Modal,
  Spin,
  Breadcrumb,
  Icon,
  Tooltip,
  Typography
} from "@sme/secretui/dist";

const { Title, Paragraph } = Typography

const _sortOptions = [
  {
    text: "Estrelas",
    value: "stars"
  },
  {
    text: "Forks",
    value: "forks"
  },
  {
    text: "Ajuda Necessária",
    value: "help-wanted-issues"
  },
  {
    text: "Atualização",
    value: "updated"
  }
];

const _orderOptions = [
  {
    text: "Crescente",
    value: "asc"
  },
  {
    text: "Decrescente",
    value: "desc"
  }
];

class TableRepositories extends Component {
  constructor(props) {
    super(props);
    this.state = {
      searchRepositoryText: "",
      datasource: props.datasource ?? [],
      sortBy: null,
      orderBy: null,
      totalCount: props.totalCount ?? 0,
      fetchedItems: 0,
      openModal: false,
      loading: false,
      modalData: {}
    };
  }

  // Handlers
  handleTextFieldSearchRepositoryOnChange(e) {
    this.setState({
      searchRepositoryText: e.target.value
    });
  }

  handleSearchRepositoryOnClick() {
    this.setState({ loading: true });
    GithubService
      .searchRepository({
        query: this.state.searchRepositoryText,
        orderBy: this.state.orderBy,
        sortBy: this.state.sortBy
      })
      .then(data => this.setState({ 
        datasource: data.items,
        totalCount: data.total_count,
        fetchedItems: data.items?.length ?? 0,
        loading: false
      }));
  }

  handleOrderOnChange(value) {
    this.setState({ orderBy: value });
  }

  handleSortOnChange(value) {
    this.setState({ sortBy: value });
  }

  handleOpenModal(id) {
    const modalData = this.state.datasource.filter(item => item.id === id)[0];

    console.log(modalData);

    this.setState({
      openModal: true,
      modalData
    });
  }

  // Components


  // Render
  render() {
    const _columns = [
      {
        title: 'Id',
        dataIndex: 'id'
      },
      {
        title: 'Nome',
        dataIndex: 'full_name',
        render: (text, record) => <a onClick={() => this.handleOpenModal(record.id)}>{text}</a>
      },
      {
        title: 'Linguagem',
        dataIndex: 'language',
        render: text => <Tag size="small">{text}</Tag>
      },
      {
        title: <Tooltip title="Stars"><Icon type="solid" icon="fa-star" /></Tooltip>,
        dataIndex: 'stargazers_count',
        render: text => <div><Icon type="solid" icon="fa-star" /> {text}</div>
      },
      {
        title: <Tooltip title="Forks"><Icon type="solid" icon="fa-code-branch" /></Tooltip>,
        dataIndex: 'forks_count',
        render: text => <div><Icon type="solid" icon="fa-code-branch" /> {text}</div>
      },
    ];

    return (
      <div>
        <Breadcrumb items={[
          {
            text: 'Repositórios',
            href: null,
            disabled: true,
          }
        ]} />
        
        <Spin spinning={this.state.loading} showTip>
          <div style={{
            borderBottom: "1px solid #ddd",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "flex-end"
          }}>
            <Padding>
              <TextField 
                id="textFieldSearchRepository"
                placeholder="Buscar repositório"
                value={this.state.searchRepositoryText}
                onChange={(e) => this.handleTextFieldSearchRepositoryOnChange(e)}
              />
            </Padding>
            <Padding minWidth="200px">
              <Select
                placeholder="Ordenar por"
                options={_sortOptions}
                onChange={(e) => this.handleSortOnChange(e)}
              />
            </Padding>
            <Padding minWidth="200px">
              <Select
                placeholder="Sentido da ordenação"
                options={_orderOptions}
                onChange={(e) => this.handleOrderOnChange(e)}
              />
            </Padding>
            <Padding>
              <Button 
                id="btnSearchRepository"
                type="primary"
                onClick={(e) => this.handleSearchRepositoryOnClick(e)}
              >
                Buscar
              </Button>
            </Padding>
          </div>
          <Padding>
            <Table
              columns={_columns}
              dataSource={this.state.datasource}
              pagination
            />
          </Padding>
          <Padding>
            <div style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "flex-end"
            }}>
              Recuperado: {this.state.fetchedItems} de {this.state.totalCount} item(s)
            </div>
          </Padding>

          <Modal
            visible={this.state.openModal}
            title="Detalhes do Repositório"
            onCancel={() => this.setState({ openModal: false })}
            footer={null}
          >
            {!this.state.isEditing && (
              <>
                <div style={{ marginBottom: '20px' }}>
                  <Title level={1} weight="extrabold">{this.state.modalData.full_name}</Title>
                  <Paragraph>{this.state.modalData.description}</Paragraph>
                </div>

                <Button
                  type="secondary"
                  onClick={() => this.setState({ isEditing: true })}
                >
                  Editar
                </Button>
              </>
            )}

            {this.state.isEditing && (
              <>
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ marginBottom: '20px' }}>
                    <TextField
                      label="Nome do repositório"
                      value={this.state.modalData.full_name}
                      onChange={(e) => this.setState({ modalData: { ...this.state.modalData, full_name: e.target.value } })}
                    />
                  </div>

                  <TextField
                    label="Descrição"
                    value={this.state.modalData.description}
                    onChange={(e) => this.setState({ modalData: { ...this.state.modalData, description: e.target.value } })}
                  />
                </div>

                <Button
                  type="secondary"
                  onClick={() => this.setState({ isEditing: false })}
                >
                  Salvar
                </Button>

                <Button
                  type="link"
                  outline
                  onClick={() => this.setState({ isEditing: false })}
                >
                  Cancelar
                </Button>
              </>
            )}
          </Modal>
        </Spin>
      </div>
    );
  }
}

export default TableRepositories;
