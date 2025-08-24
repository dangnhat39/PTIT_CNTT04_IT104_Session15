import React, { Component } from 'react'
type Count = {
    count: number
}

export default class Counter extends Component<{}, Count> {
    interval ?: number;
    constructor(props: {}) {
        super(props) ;
        this.state = {
            count: 0
        }
    }
    componentDidMount(): void {
        this.interval = setInterval(() => {
            this.setState({
                count: this.state.count === 10 ? 0 : this.state.count +1
            })
        },1000)
    }
    componentWillUnmount(): void {
        clearInterval(this.interval);
    }
  render() {
    return (
      <div>
        <h3>Counter: {this.state.count}</h3>
      </div>
    )
  }
}
