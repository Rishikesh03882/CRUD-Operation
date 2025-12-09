import React, { useContext, useState } from 'react'
import { listContext } from '../App';

const AddEmp = () => {

    const { employeelist, setEmployeeList } = useContext(listContext)
    const [formValue, setformValue] = useState(
        {
            EmployeeName: "",
            Employeeid: "",
            Designation: "",
            Email: "",
            education: "",
            address: "",
            salary: "",
            joiningdate: "",
            performance: ""
        }


    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        // console.log("name",name);
        // console.log("value",value);
        setformValue({ ...formValue, [name]: value })

    };


    const handleSubmit = (e) => {
        e.preventDefault();
        setEmployeeList([...employeelist, formValue]);
        console.log('employee-list', employeelist);
    }

    return (
        <div className='container-fluid'>
            <div className="row mt-4">
                <div className="col-12">
                    <div className="card">
                        <div className="card-header">
                            <h4 className='m-0'>ADD EMPLOYEE</h4>

                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="row row-gap-3">
                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>EMPLOYEE NAME</label>
                                        <input type='text' placeholder='EMPLOYEE NAME' className='form-input' name="EmployeeName" onChange={handleChange} />
                                    </div>

                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>EMPLOYEE ID</label>
                                        <input type='text' placeholder='EMPLOYEE ID' className='form-input' name="Employeeid" onChange={handleChange} />
                                    </div>

                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>DESIGNATION</label>
                                        <input type='text' placeholder='DESIGNATION' className='form-input' name="Designation" onChange={handleChange} />
                                    </div>

                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>EMAIL</label>
                                        <input type='text' placeholder='EMAIL' className='form-input' name="Email" onChange={handleChange} />
                                    </div>

                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>EDUCATION</label>
                                        <input type='text' placeholder='EDUCATION' className='form-input' name="education" onChange={handleChange} />
                                    </div>

                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>ADDRESS</label>
                                        <input type='text' placeholder='ADDRESS' className='form-input' name='address' onChange={handleChange} />
                                    </div>

                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>SALARY</label>
                                        <input type='text' placeholder='SALARY' className='form-input' name="salary" onChange={handleChange} />
                                    </div>

                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>JOINING DATE</label>
                                        <input type='date' placeholder='JOINING DATE' className='form-input' name='joiningdate' onChange={handleChange} />
                                    </div>


                                    <div className="col-3">
                                        <label htmlFor="" className='font-size-13'>PERFORMANCE</label>
                                        <select id='' className='form-input' name="performance" onChange={handleChange}>
                                            <option value='normal'>NORMAL</option>
                                            <option value='average'>AVERAGE</option>
                                            <option value='excellent'>EXCELLENT</option>
                                        </select>
                                    </div>


                                </div>

                                <div className="row">
                                    <div className="col-12 d-flex justify-content-end">
                                        <button className='btn btn-primary' type='submit'>SUBMIT</button>
                                    </div>

                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddEmp
