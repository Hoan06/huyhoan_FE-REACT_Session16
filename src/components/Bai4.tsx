import { Component } from 'react'

interface State {
    count: number
}

export class Bai4 extends Component<object,State> {
    constructor(props: object){
        super(props)
        this.state = {
            count: 0
        }
    }

    handleClick = () => {
        this.setState({
            count: this.state.count + 1
        })
    }
  render() {
    return (
      <div>
        Số lần : {this.state.count} 
        <br /><button onClick={this.handleClick}>Click me , pleaseeeeeeeeeeeeeeeeeeee!</button>
      </div>
    )
  }
}
