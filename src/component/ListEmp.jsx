import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { listContext } from '../App'

const ListEmp = () => {

  const { employeeList, setEmployeeList } = useContext(listContext)

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setEmployeeList(employeeList.filter((_, i) => i !== index))
    }
  }

  return (
    <div className='container-fluid'>
      <div className='row mt-4'>
        <div className="col-12 px-4">
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <h4 className='m-0'>EMPLOYEE LIST</h4>
              <NavLink to="/add" className='btn btn-primary'>
                CREATE NEW
              </NavLink>
            </div>

            <div className="card-body">
              <table className="table table-striped-columns">

                <thead>
                  <tr>
                    <th>SR.NO</th>
                    <th>Name</th>
                    <th>ID</th>
                    <th>Email</th>
                    <th>Designation</th>
                    <th>Performance</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {employeeList.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center">
                        No employees found
                      </td>
                    </tr>
                  ) : (
                    employeeList.map((employee, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{employee.EmployeeName}</td>
                        <td>{employee.Employeeid}</td>
                        <td>{employee.Email}</td>
                        <td>{employee.Designation}</td>
                        <td>{employee.performance}</td>
                        <td>
                          <NavLink
                            to={`/view/${index}`}
                            className="btn btn-info btn-sm me-2"
                          >
                            View
                          </NavLink>

                          <NavLink
                            to={`/edit/${index}`}
                            className="btn btn-warning btn-sm me-2"
                          >
                            Edit
                          </NavLink>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(index)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ListEmp
