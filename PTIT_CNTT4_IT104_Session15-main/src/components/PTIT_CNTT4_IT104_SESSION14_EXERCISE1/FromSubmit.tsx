import React, { Component } from "react";
type Mail = {
  mail: string;
};

export default class FromSubmit extends Component<{}, Mail> {
  constructor(props: {}) {
    super(props);
    this.state = {
      mail: "",
    };
  }
  handleSubmit=(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(this.state);
    

  }
  handleChange=(e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState ({
        mail: e.target.value
    })
  }
  render() {
    return (
      <div>
        <h2>Form</h2>
        <form action="" onSubmit={this.handleSubmit}>
          <label htmlFor="">Email</label>
          <br />
          <input
            type="text"
            placeholder="nhathta@gmail.com"
            onChange={this.handleChange}
            name="mail"
          />
          <button>Submit</button>
        </form>
      </div>
    );
  }
}
