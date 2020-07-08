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
  constructor() {
    super();
  }

  render() {
    return (
      <ThemeProvider theme={tema}>
        <div>
          <Card>
            <Card.Header>Login</Card.Header>
            <Card.Body>
              <div>
                <div style={{ margin: '0.5rem 0' }}>
                  <TextField
                    label="Usuário"
                    placeholder="E-mail"
                    prefix={<Icon type="solid" icon="fa-user" />}
                  />
                </div>
                <div style={{ margin: '0.5rem 0' }}>
                  <TextField
                    label="Senha"
                    placeholder=""
                    prefix={<Icon type="solid" icon="fa-key" />}
                  />
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'flex-end',
                  }}
                >
                  <Button type="primary">Entrar</Button>
                </div>
              </div>
            </Card.Body>
            <Card.Footer>
              <a href="#">Novo pedido</a>
            </Card.Footer>
          </Card>
        </div>
      </ThemeProvider>
    );
  }
}

export default Form;

const wrapper = document.getElementById("container");
wrapper ? ReactDOM.render(<Form />, wrapper) : false;
