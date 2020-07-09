import React, { PureComponent } from "react";

class Padding extends PureComponent {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div style={{
          padding: "0.5em",
          minWidth: this.props.minWidth ?? "auto",
          minHeight: this.props.minHeight ?? "auto"
      }}>
          {this.props.children}
      </div>
    );
  }
}

export default Padding;
