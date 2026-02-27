import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function Admin() {

  const [visible, setVisible] = useState('Task_List');
  const [taskdata, setTaskdata] = useState({});
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);

  const taskchange = (e) => {
    setTaskdata({ ...taskdata, [e.target.name]: e.target.value })
  }

  const tasksubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('userDetails')
    const resTask = await axios.post("http://localhost:5000/api/task", taskdata,    {
        headers: {
          Authorization: `Bearer ${token}` 
        }});
    setTaskdata({});
  }

  useEffect(() => {
    getEmployees();
  }, []);

  useEffect(() => {
    getTask();
  }, []);

  const getEmployees = async () => {
    try {
      const resEmployee = await axios.get("http://localhost:5000/api/employees");
      setEmployees(resEmployee.data);
    } catch (error) {
      console.error(error);
    }
  };
  const getTask = async () => {
     const token = localStorage.getItem("userDetails");
    try {
      const resTask = await axios.get("http://localhost:5000/api/gettask",{
  headers: {
    Authorization: `Bearer ${token}`
  }
});
      setTasks(resTask.data);
    } catch (error) {
      console.error(error.response?.data);  
    }
  };


  return (
    <>
      <div className='flex items-center justify-between bg-[#2b85b2] h-[75px] mt-4 mx-4  rounded-lg '>
        <h1 className=' text-[32px] font-bold text-[#E0F7FA] pl-3'>Track Task</h1>
        <h1 className="text-[24px] font-bold text-[#E0F7FA] pr-3">Hii admin</h1>
      </div>
      <div className='h-screen ml-4 mt-4 shadow-xl text-gray-800 rounded-lg w-[200px] bg-[#2b85b2] p-5 space-y-5 fixed'>
        <button className="text-[20px] text-white font-bold flex gap-2 p-2 cursor-pointer active:bg-[#30649d] " onClick={() => setVisible('Task_List')} ><i className="fi fi-sr-rectangle-list text-[25px]  mr-2"></i>Task List </button>
        <button className="text-[20px] text-white font-bold p-2 cursor-pointer active:bg-[#30649d] " onClick={() => setVisible('Add_Task')}><i className="fi fi-sr-square-plus text-[25px] mr-4" ></i>Add Task </button>
      </div>
      {visible === 'Task_List' && (
        <div className="ml-[230px]  mr-4 mt-4 border-[#6fb6d8]  space-y-5 border-2 p-6 bg-white shadow-xl rounded-lg  text-gray-800">
          {tasks.map((task) => (
            <div key={task._id} className="shadow-xl p-3 bg-gray-200 rounded-lg w-full">
              <p>
                <span className="font-semibold">Task Name:</span>{" "}
                {task.task_name}
              </p>

              <p>
                <span className="font-semibold">Task allocated Employee:</span>{" "}
                {task.employee?.name}
              </p>

              <p>
                <span className="font-semibold">Deadline:</span>{" "}
                {new Date(task.date).toLocaleDateString("en-GB")}
              </p>

              <p>
                <span className="font-semibold">Description:</span>{" "}
                {task.description}
              </p>
              <p>
                <span className="font-semibold">Guidelines:</span>{" "}
                {task.guidelines}
              </p>

            </div>
          ))}
        </div>)}
      {visible === 'Add_Task' && (
        <div className="ml-[230px]  mr-4 mt-4 border-[#6fb6d8] border-2 p-6 bg-white shadow-xl rounded-lg  text-gray-800">
          <form onSubmit={tasksubmit} className="flex flex-col space-y-3" >
            <input type="text" placeholder='Task or Project Name' name='task_name' value={taskdata.task_name ?? ""} onChange={taskchange} className="border-2 border-[#e0e0e0] rounded-lg p-2 w-[500px] focus:outline-none focus:border-[#074f9c]" required />
            <input type="text" placeholder='Description about your Task' name='description' value={taskdata.description ?? ""} onChange={taskchange} className="border-2 border-[#e0e0e0] rounded-lg p-2 w-[500px] focus:outline-none focus:border-[#074f9c]" required />
            <input type="text" placeholder='Guidelines to Follow' name='guidelines' value={taskdata.guidelines ?? ""} onChange={taskchange} className="border-2 border-[#e0e0e0] rounded-lg p-2 w-[500px] focus:outline-none focus:border-[#074f9c]" required />
            <div className="flex space-x-3">
              <div className="flex space-x-5">
                <label htmlFor="employee">Choose a Employee : </label>
                <select className='border-2 border-[#e0e0e0] focus:outline-none focus:ring-0 focus:border-[#074f9c] rounded-lg' name="employee" id="employee" value={taskdata.employee ?? ""} onChange={taskchange} required>
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp._id}>{emp.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex space-x-5 ">
                <label htmlFor="Date" className="">Deadline : </label>
                <input type="date" className="border-2 border-[#e0e0e0] focus:outline-none focus:ring-0 focus:border-[#074f9c] rounded-lg" name='date' value={taskdata.date ?? ""} onChange={taskchange} required />
              </div>
            </div>


            <div className="flex justify-center items-center">
              <button type="submit" className=" mt-5 bg-[#2b85b2] text-[18px] text-white px-7 py-2 rounded-lg active:bg-[#30649d] cursor-pointer "> Add Task </button>
            </div>
          </form>
        </div>)}
    </>
  )
}
