import React, { Component } from "react";

type Color = {
  color: string;
};

export default class FormSubmit extends Component<{}, Color> {
  constructor(props: {}) {
    super(props);
    this.state = {
      color: "",
    };
  }

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(this.state);
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // console.log(e.target.value);
    this.setState({
        color: e.target.value
    });
  };

  render() {
    return (
      <div>
        <h2>Color</h2>
        <p>Form</p>
        <form onSubmit={this.handleSubmit}>
          <label>Màu sắc</label>
          <br />
          <input
            type="color"
            name="color"
            // value={this.state.color}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}