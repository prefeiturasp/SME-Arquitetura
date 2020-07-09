import React, { Component } from "react";
import ReactDOM from "react-dom";
import { 
  Card,
  TextField,
  Icon,
  Button,
  Typography,
  useTheme
} from "../../../../../../SME-ReactUI-Components/dist/index";
import { ThemeProvider } from "styled-components";
import Temas from "../config/themes";

const tema = useTheme(Temas.temaSGP);

class Form extends Component {
  constructor(props) {
    super(props);

    this.state = {
      usuario: props.usuario,
      senha: props.senha
    };
  }

  handleUsuarioOnChange(event) {
    this.setState({
      usuario: event.target.value
    });
  }

  handleSenhaOnChange(event) {
    this.setState({
      senha: event.target.value
    });
  }

  handleEntrarOnClick() {
    let credenciais = `${this.state.usuario}:${this.state.senha}`;
    console.log(credenciais);
    const requestOptions = {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Basic ${btoa(credenciais)}`
      }
    };

    fetch('https://api.github.com', requestOptions)
        .then(response => response.json())
        .then(console.log);
  }

  render() {
    return (
      <ThemeProvider theme={tema}>
        <div style={{ 
          maxWidth: "300px",
          margin: "20px auto"
        }}>
          <Card rounded animated>
            <Card.Header>Login</Card.Header>
            <Card.Body>
              <div>
                <div style={{ margin: '0.5rem 0' }}>
                  <TextField
                    label="Usuário"
                    value={this.state.usuario}
                    placeholder="Nome do usuario"
                    onChange={e => this.handleUsuarioOnChange(e)}
                  />
                </div>
                <div style={{ margin: '0.5rem 0' }}>
                  <TextField.Password
                    label="Senha"
                    value={this.state.senha}
                    placeholder="Sua senha"
                    onChange={e => this.handleSenhaOnChange(e)}
                  />
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'flex-end',
                  }}
                >
                  <Button onClick={e => this.handleEntrarOnClick(e)} type="primary">Entrar</Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </ThemeProvider>
    );
  }
}

export default Form;

const wrapper = document.getElementById("container");
wrapper ? ReactDOM.render(<Form />, wrapper) : false;
