import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
      <div className="container bg-light">
        <div className="row justify-content-center">
          <div className="col-8">

            <div className="d-flex align-items-center justify-content-between">
              <h1 className="fw-bolder text-black">Task List</h1>
              <button id="btn-show-form" className="btn btn-primary">+ Add Task</button>
            </div>

            <form id="add-task-form" className="d-none bg-white border border-primary p-4 mt-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="fw-bold mb-0">Add Task</h4>
                <button type="button" id="btn-close-form" className="btn-close"></button>
              </div>

              <div className="mb-3">
                <label htmlFor="task-input" className="form-label text-secondary fw-semibold">Task</label>
                <input type="text" id="task-input" className="form-control" placeholder="Type your task here..."
                  maxLength={100} />
              </div>

              <div className="mb-4">
                <label className="form-label text-secondary fw-semibold d-block">Priority</label>

                <input type="radio" className="btn-check" name="priority" id="priority-high" value="High" />
                <label className="btn btn-outline-danger btn-sm me-2 px-4" htmlFor="priority-high">High</label>

                <input type="radio" className="btn-check" name="priority" id="priority-medium" value="Medium" />
                <label className="btn btn-outline-warning btn-sm me-2 px-4" htmlFor="priority-medium">Medium</label>

                <input type="radio" className="btn-check" name="priority" id="priority-low" value="Low" />
                <label className="btn btn-outline-success btn-sm px-4" htmlFor="priority-low">Low</label>
              </div>

              <div className="text-end">
                <button type="button" id="btn-add-task" className="btn btn-secondary px-4">
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="row justify-content-center mt-1">

          {/* <!-- item 1 --> */}
          <div className="col-8">
            <ul className="list-group gap-3">
              <li className="list-group-item d-flex justify-content-between align-items-center rounded-5 px-5 py-3">
                <div className="">
                  <h4 className="text-secondary">Task</h4>
                  <p className="fs-5">Go to gym</p>
                </div>
                <div>
                  <h4 className="text-secondary">Priority</h4>
                  <h5 className="text-danger">High</h5>
                </div>
                <div className="bg-secondary-subtle rounded-3 text-secondary text-center px-3">
                  To Do
                </div>
                <div className="circle">
                  <div className="rounded-circle border border-3 border-primary"
                    style={{ width: "30px", height: "30px" }}>
                  </div>
                </div>
                <div>
                  <button>
                    <img src="../../src/icons/pen.svg" alt="" />
                  </button>
                  <button>
                    <img src="../../src/icons/trash3-fill.svg" alt="" />
                  </button>
                </div>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center rounded-5 px-5 py-3">
                <div className="">
                  <h4 className="text-secondary">Task</h4>
                  <p className="fs-5">Go to gym</p>
                </div>
                <div>
                  <h4 className="text-secondary">Priority</h4>
                  <h5 className="text-danger">High</h5>
                </div>
                <div className="bg-secondary-subtle rounded-3 text-secondary text-center px-3">
                  To Do
                </div>
                <div className="circle">
                  <div className="rounded-circle border border-3 border-primary"
                    style={{ width: "30px", height: "30px" }}>
                  </div>
                </div>
                <div>
                  <button>
                    <img src="../../src/icons/pen.svg" alt="" />
                  </button>
                  <button>
                    <img src="../../src/icons/trash3-fill.svg" alt="" />
                  </button>
                </div>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center rounded-5 px-5 py-3">
                <div className="">
                  <h4 className="text-secondary">Task</h4>
                  <p className="fs-5">Go to gym</p>
                </div>
                <div>
                  <h4 className="text-secondary">Priority</h4>
                  <h5 className="text-danger">High</h5>
                </div>
                <div className="bg-secondary-subtle rounded-3 text-secondary text-center px-3">
                  To Do
                </div>
                <div className="circle">
                  <div className="rounded-circle border border-3 border-primary"
                    style={{ width: "30px", height: "30px" }}>
                  </div>
                </div>
                <div>
                  <button>
                    <img src="../../src/icons/pen.svg" alt="" />
                  </button>
                  <button>
                    <img src="../../src/icons/trash3-fill.svg" alt="" />
                  </button>
                </div>
              </li>
            </ul>

          </div>
        </div>
      </div >
    </>
  )
}

export default App
