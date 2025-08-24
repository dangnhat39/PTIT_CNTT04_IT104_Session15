import React, { Component } from 'react'
type Compeled = {
    compeled: string,
    fount: boolean
}

export default class InputRange extends Component<{}, Compeled> {
    constructor(props: {}) {
        super(props);
        this.state = {
            compeled: "",
            fount: false
        }
    }
    handleSubmit=(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        this.setState({fount: true})

    }
    handleChange=(e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({compeled: e.target.value});
        this.setState({fount: false})
    }
  render() {
    return (
      <div>
        <h2>Tiến độ hoàn thành: {this.state.fount ? this.state.compeled + "%" : ""}  </h2>
        <form action="" onSubmit={this.handleSubmit}>
            <input type="range" 
            onChange={this.handleChange}
            name= "compeled"
            value={this.state.compeled}
            />
            <br />
            <button>Submit</button>
        </form>
      </div>
    )
  }
}
