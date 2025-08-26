import { Component } from 'react'

interface State {
    isLoggedIn: boolean
}

export class Bai2 extends Component<object,State> {
    constructor(props: object){
        super(props)
        this.state = {
            isLoggedIn: true
        }
    }

    handleChange = () => {
        this.setState({
            isLoggedIn: !this.state.isLoggedIn
        })
    }
    
  render() {
    return (
      <div>
        {this.state.isLoggedIn ? "Xin chào User!" : "Vui lòng đăng nhập để tiếp tục."} <br />
        <button onClick={this.handleChange}>{this.state.isLoggedIn ? "Đăng xuất" : "Đăng nhập"}</button>
      </div>
    )
  }
}


