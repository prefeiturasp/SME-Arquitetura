import React, { Component } from "react";
import ReactDOM from "react-dom";
// import { Card } from "..\\..\\..\\..\\..\\..\\SME-ReactUI-Components\\dist";
import { Card } from "@sme/secretui";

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
        <Card>
          <Card.Header>Título</Card.Header>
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
