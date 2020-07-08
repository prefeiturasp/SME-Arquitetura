import React, { Component } from "react";
import ReactDOM from "react-dom";
import { Card } from "/Users/brunoalevato/Documents/projects/prefeiturasp/SME-ReactUI-Components/dist/index";

class Form extends Component {
  constructor() {
    super();

    this.state = {
      value: ""
    };

    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(event) {
    const { value } = event.target;
    this.setState(() => {
      return {
        value
      };
    });
  }

  render() {
    return (
      <div>
        <Card rounded animate borderLeft>
          <Card.Header bordered={false}>Título</Card.Header>
          <Card.Body>
            <div>Conteúdo</div>
            <div>Conteúdo</div>
            <div>Conteúdo</div>
            <div>Conteúdo</div>
          </Card.Body>
          <Card.Footer>
            <a href="#">Novo pedido</a>
          </Card.Footer>
        </Card>
      </div>
    );
  }
}

export default Form;

const wrapper = document.getElementById("container");
wrapper ? ReactDOM.render(<Form />, wrapper) : false;
