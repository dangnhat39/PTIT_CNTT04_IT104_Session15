import React, { Component } from 'react'
type BirthDate = {
  date: string;
  fonud: boolean;
};

export default class FromDate extends Component<{}, BirthDate> {
    constructor(props: {}) {
    super(props);
    this.state = {
      date: "",
      fonud: false
    };
  }

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    this.setState({fonud: true})
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ date: e.target.value });
    this.setState({fonud:false})
  };
  render() {
    return (
      <div>
        <h2>Ngày sinh: {this.state.fonud ? this.state.date: ""}</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="date"
            value={this.state.date}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    )
  }
}
