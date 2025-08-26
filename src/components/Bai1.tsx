import { Component } from 'react'

interface Subject {
    subject: string
}

interface State {
    subjects: Subject[];
}

export class Bai1 extends Component<object,State> {
    state: State = {
        subjects: [
            {subject:"Toán"},
            {subject:"Văn"},
            {subject:"Anh"},
            {subject:"Hóa"},
            {subject:"Sinh"}
        ],
    }
  render() {
    return (
      <div>
        <h2>Danh sách môn học :</h2>
        {this.state.subjects.map((sub) => {
           return <div style={{border: "1px solid black",padding: "10px",marginBottom: "10px",borderRadius: "8px",backgroundColor: "#e0f7fa"}}>{sub.subject}</div>
        })}
      </div>
    )
  }
}
