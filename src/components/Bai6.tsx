import { Component } from 'react'

interface State {
    isDarkMode: boolean
}

export class Bai6 extends Component<object,State> {
    constructor(props: object){
        super(props)
        this.state = {
            isDarkMode: false
        }
    }

    handleClick = () => {
        this.setState({
            isDarkMode: !this.state.isDarkMode
        })
    }
  render() {
    return (
        <>
        {this.state.isDarkMode ? <div style={{height: '300px',width: '500px',backgroundColor: "white"}}>
            <p style={{color: 'black'}}>Chế độ sáng đang bật</p>
        <button onClick={this.handleClick} style={{marginTop: '120px'}}>Chuyển theme</button>
      </div> : <div style={{height: '300px',width: '500px',backgroundColor: 'black'}}>
        <p style={{color: 'white'}}>Chế độ tối đang bật</p>
        <button onClick={this.handleClick} style={{marginTop: '120px'}}>Chuyển theme</button>
      </div>} 
        </>
    )
  }
}
