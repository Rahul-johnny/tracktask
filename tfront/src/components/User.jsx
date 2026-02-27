import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function User() {
  const [tasks, setTasks] = useState([]);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);
  const fetchTasks = async () => {
    try {

      const token = localStorage.getItem("userDetails");

      if (token) {
        const data = token.split(".");
        const decoded = JSON.parse(window.atob(data[1]));
        setUserName(decoded.name);
      }
      const response = await axios.get(
        "http://localhost:5000/api/mytasks",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTasks(response.data);

    } catch (error) {
      console.log("Error fetching tasks", error);
    }
  };

  return (
    <>
      <div className='flex items-center justify-between bg-[#2b85b2] h-[75px] mt-4 mx-4  rounded-lg '>
        <h1 className=' text-[32px] font-bold text-[#E0F7FA] pl-3'>Track Task</h1>
        <h1 className="text-[24px] font-bold text-[#E0F7FA] pr-3">Welcome, {userName}</h1>
      </div>

      <div className='h-screen ml-4 mt-4 shadow-xl text-gray-800 rounded-lg w-[200px] bg-[#2b85b2] p-5 space-y-5 fixed'>
        <button className="text-[20px] text-white font-bold flex gap-2 p-2 cursor-pointer active:bg-[#30649d] " ><i className="fi fi-sr-rectangle-list text-[25px]  mr-2"></i>My Task </button>
      </div>
      {tasks.length === 0 ? (
        <p className='ml-[230px] mt-4 font-semibold text-[24px]'>No tasks assigned</p>
      ) : (
        tasks.map((task) => (
          <div className="ml-[230px]  mr-4 mt-4 border-[#6fb6d8] border-2 p-6 bg-white shadow-xl rounded-lg  text-gray-800">

            <div key={task._id} className="shadow-xl p-3 bg-gray-200 rounded-lg w-full">
              <p>
                <span className="font-semibold">Task Name:</span>{" "}
                {task.task_name}
              </p>

              <p>
                <span className="font-semibold">Description:</span>{" "}
                {task.description}
              </p>
              <p>
                <span className="font-semibold">Deadline:</span>{" "}
                {new Date(task.date).toLocaleDateString("en-GB")}
              </p>

              <p>
                <span className="font-semibold">Guidelines:</span>{" "}
                {task.guidelines}
              </p>

            </div>
          </div>
        ))
      )}
    </>
  )
}
