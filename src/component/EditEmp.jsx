import React, { useContext, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { listContext } from '../App'

const EditEmp = () => {

  const { index } = useParams()
  const navigate = useNavigate()
  const { employeeList, setEmployeeList } = useContext(listContext)

  const employee = employeeList[index]

  const [formData, setFormData] = useState({ ...employee })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleUpdate = (e) => {
    e.preventDefault()
    const updatedList = [...employeeList]
    updatedList[index] = formData
    setEmployeeList(updatedList)
    navigate('/')
  }

  if (!employee) {
    return <h4 className="text-center mt-4">Employee not found</h4>
  }

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h4>Edit Employee</h4>
        </div>

        <div className="card-body">
          <form onSubmit={handleUpdate}>

            <input
              className="form-control mb-2"
              name="EmployeeName"
              value={formData.EmployeeName}
              onChange={handleChange}
              placeholder="Name"
            />

            <input
              className="form-control mb-2"
              name="Employeeid"
              value={formData.Employeeid}
              onChange={handleChange}
              placeholder="Employee ID"
            />

            <input
              className="form-control mb-2"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              placeholder="Email"
            />

            <input
              className="form-control mb-2"
              name="Designation"
              value={formData.Designation}
              onChange={handleChange}
              placeholder="Designation"
            />

            <input
              className="form-control mb-3"
              name="performance"
              value={formData.performance}
              onChange={handleChange}
              placeholder="Performance"
            />

            <button className="btn btn-success me-2">Update</button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default EditEmp
