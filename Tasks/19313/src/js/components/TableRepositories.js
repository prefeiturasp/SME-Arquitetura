import React, { Component } from "react";
import Padding from "./Padding";
import GithubService from "../services/GithubService";

import { 
  Table,
  TextField,
  Button,
  Icon,
  Tag,
  Select,
  Modal,
  Spin
} from "../../../../../../SME-ReactUI-Components/dist/index";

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

  // Components


  // Render
  render() {
    const _columns = [
      {
        title: 'Id',
        dataIndex: 'id',
        key: 'node_id'
      },
      {
        title: 'Nome',
        dataIndex: 'full_name',
        key: 'full_name',
        render: text => <a onClick={() => this.setState({ openModal: true })}>{text}</a>
        // render: text => <a href={`https://github.com/${text}`}>{text}</a>
      },
      {
        title: 'Linguagem',
        dataIndex: 'language',
        key: 'language',
        render: text => <Tag size="small">{text}</Tag>
      },
      {
        title: '',
        dataIndex: 'stargazers_count',
        key: 'stargazers_count',
        render: text => <Tag size="small">{text} estrelas</Tag>
      },
      {
        title: '',
        dataIndex: 'forks_count',
        key: 'forks_count',
        render: text => <Tag size="small">{text} forks</Tag>
      },
    ];

    return (
      <div>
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
            footer={[
              // <Button type="primary" key="back" onClick={() => this.setState({ openModal: false })}>
              //   Fechar
              // </Button>,
            ]}
            onCancel={() => this.setState({ openModal: false })}
          >
            <p>Some contents...</p>
            <p>Some contents...</p>
            <p>Some contents...</p>
            <p>Some contents...</p>
            <p>Some contents...</p>
          </Modal>
        </Spin>
      </div>
    );
  }
}

export default TableRepositories;
