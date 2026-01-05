import React, { useContext } from 'react'
import { useParams, NavLink } from 'react-router-dom'
import { listContext } from '../App'

const ViewEmp = () => {

  const { index } = useParams()
  const { employeeList } = useContext(listContext)

  const employee = employeeList[index]

  if (!employee) {
    return <h4 className="text-center mt-4">Employee not found</h4>
  }

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h4>Employee Details</h4>
        </div>

        <div className="card-body">
          <p><b>Name:</b> {employee.EmployeeName}</p>
          <p><b>ID:</b> {employee.Employeeid}</p>
          <p><b>Email:</b> {employee.Email}</p>
          <p><b>Designation:</b> {employee.Designation}</p>
          <p><b>Performance:</b> {employee.performance}</p>

          <NavLink to="/" className="btn btn-secondary mt-3">
            Back
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default ViewEmp
