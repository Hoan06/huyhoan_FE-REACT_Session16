import { Component } from 'react'

interface State {
    name: string
    email: string
    age: number
    error: string
    submitted: boolean
}

export default class Bai5 extends Component<object,State> {
    constructor(props: object){
        super(props)
        this.state = {
            name: '',
            email: '',
            age: 0,
            error: '',
            submitted: false
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name,value} = e.target;
        this.setState({
            ...this.state,
            [name]: value
        });
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        console.log(this.state.name);
        const {email} = this.state
        if (!email.includes('@')){
            this.setState({
                error: "Email không hợp lệ!"
            })
            return;
        }
        if(this.state.age < 0){
            this.setState({
                error: "Tuổi không hợp lệ!"
            })
            return;
        }
        this.setState({
            error: '',
            submitted: true
        })
    }

    handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: 0,
      error: "",
      submitted: false,
    });
  };
  render() {
    const { name, email, age, error, submitted } = this.state;
    return (
      <div>
        <h2>Nhập thông tin người dùng : </h2>
        <form action="" onSubmit={this.handleSubmit} >
            <input name='name' value={name} type="text" placeholder='Họ và tên' onChange={this.handleChange} /> <br />
            <input name='email' value={email} type="email" placeholder='Email' onChange={this.handleChange}/><br />
            <input name='age' value={age} type="text" placeholder='Tuổi' onChange={this.handleChange}/>
            <div>
                <button type='submit'>Gửi</button>
                <button onClick={this.handleReset} type='button'>Xóa tất cả</button>
            </div>
        </form>
        {error && <p style={{color: "red"}}>{error}</p>}
         {submitted && !error && (
          <div style={{ marginTop: "10px", border: "1px solid #ddd", padding: "10px" }}>
            <h3>Thông tin đã nhập:</h3>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    )
  }
}
