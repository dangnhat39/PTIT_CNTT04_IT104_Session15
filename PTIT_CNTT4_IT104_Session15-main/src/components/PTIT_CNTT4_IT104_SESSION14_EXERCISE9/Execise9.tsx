import { Component } from "react";

type Task = {
  id: number;
  taskName: string;
  completed: boolean;
};
type InitialState = {
  taskName: string;
  tasks: Task[];
  isEdit: boolean;
  editId: number | null;
};
export default class Baitap9 extends Component<object, InitialState> {
  constructor(props: object) {
    super(props);
    this.state = {
      taskName: "",
      isEdit: false,
      editId: null,
      //   tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
      tasks: [
        {
          id: 1,
          taskName: "công việc 1",
          completed: true,
        },
        {
          id: 2,
          taskName: "công việc 2",
          completed: true,
        },
        {
          id: 3,
          taskName: "công việc 3",
          completed: false,
        },
      ],
    };
  }

  // thêm
  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    this.setState({
      ...this.state,
      taskName: e.target.value,
    });
  };
  handleSubmit = () => {
    if (this.state.taskName === "") {
      alert("Dữ liệu trống!");
    } else {
      if (this.state.isEdit) {
        // chức năng sửa
        // tìm vị trí index thông qua id
        this.setState({
          ...this.state,
          taskName: "",
          editId: null,
          isEdit: false,
          tasks: this.state.tasks.map((element) => {
            if (element.id === this.state.editId) {
              return {
                ...element,
                taskName: this.state.taskName,
              };
            } else {
              return element;
            }
          }),
        });
      } else {
        // chức năng thêm
        const newObj = {
          id: new Date().getTime(),
          taskName: this.state.taskName,
          completed: false,
        };
        this.setState({
          ...this.state,
          tasks: [...this.state.tasks, newObj],
          taskName: "",
        });
      }
    }
  };

  
  handleEdit = (id: number) => {
    let edit = this.state.tasks.find((e) => e.id === id);
    if (edit) {
      this.setState({
        ...this.state,
        taskName: edit.taskName,
        isEdit: true,
        editId: id,
      });
    }
  };
  handleDelete = (id: number) => {
    this.setState({ tasks: this.state.tasks.filter((item) => item.id !== id) });
  };
  toggleComplete = (id: number) => {
    this.setState({
      tasks: this.state.tasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
    });
  };

  render() {
    const completedCount = this.state.tasks.filter(
      (item) => item.completed
    ).length;
    return (
      <div>
        <h1> DANH SÁCH CÔNG VIỆC</h1>
        <input
          type="text"
          placeholder="thêm công việc"
          value={this.state.taskName}
          onChange={this.handleChange}
        />
        <button onClick={this.handleSubmit}>
          {this.state.isEdit ? "Cập nhật" : "Thêm"}
        </button>
        <ul>
          {this.state.tasks.map((item) => {
            return (
              <ol>
                <input
                  checked={item.completed === true}
                  type="checkbox"
                  onChange={() => this.toggleComplete(item.id)}
                />
                {item.completed ? (
                  <span style={{ textDecoration: "line-through" }}>
                    {item.taskName}
                  </span>
                ) : (
                  <span>{item.taskName}</span>
                )}
                <button onClick={() => this.handleEdit(item.id)}>Sửa</button>
                <button onClick={() => this.handleDelete(item.id)}>Xóa</button>
              </ol>
            );
          })}
        </ul>
        <p>
          Số lượng công việc hoàn thành {completedCount}/
          {this.state.tasks.length}tổng số công việc
        </p>
      </div>
    );
  }
}
