import React, { useEffect, useState } from 'react'
import logo from "../assets/logo.png"

function AdvancedTodo() {

    const [task, setTask] = useState("")
    const [date, setDate] = useState("")
    const [priority, setPriority] = useState("Medium")

    const [taskData, setTaskData] = useState(() => {
        const savedTasks = localStorage.getItem("tasks")
        return savedTasks ? JSON.parse(savedTasks) : []
    })
    //Extracting from the Local Storage and parsing it to JavaScript Object
    const [completedTask, setCompletedTask] = useState(() => {
        const savedCompleted = localStorage.getItem("completedTasks")
        return savedCompleted ? JSON.parse(savedCompleted) : []
    })

    // Savingg Data in Local Storage whenever there is a change in taskData or completedTask
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(taskData))
        localStorage.setItem("completedTasks", JSON.stringify(completedTask))
    }, [taskData, completedTask])

    // Add Task
    const handleSubmit = (e) => {
        e.preventDefault()

        if (!task.trim()) return

        const newTask = {
            id: Date.now(),
            text: task,
            dueDate: date,
            priority: priority
        }

        setTaskData([...taskData, newTask])

        setTask("")
        setDate("")
        setPriority("Medium")
    }

    // Complete Task
    const handleCompletion = (id) => {

        const completed = taskData.find((task) => task.id === id)

        setCompletedTask([...completedTask, completed])

        const updatedTasks = taskData.filter((task) => task.id !== id)

        setTaskData(updatedTasks)
    }

    // Delete Task
    const handleDelete = (id) => {
        const updatedTasks = taskData.filter((task) => task.id !== id)

        setTaskData(updatedTasks)
    }

    return (
        <div className='min-h-screen flex justify-center flex-col items-center p-5'>
            <nav className='flex items-end flex-col'><img className='h-22' src={logo} alt="Logo" /> <p className='font-semibold text-green-800 font-mono'>Plan it, Do it, Done!</p></nav>

            <div className=' shadow-lg rounded-2xl p-6 w-full max-w-8xl'>

                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col md:flex-row gap-3'>
                        <input
                            className='border rounded-lg p-3 w-full focus:outline-none focus:ring-3 focus:ring-blue-400'
                            type="text"
                            placeholder='✚ Add New Task'
                            value={task}
                            onChange={(e) => setTask(e.target.value)} />
                        <input
                            className='border rounded-lg p-3'
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)} />

                        <select className='border rounded-lg p-3'
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}>
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                        </select>

                        <button
                            className='bg-green-400 hover:bg-green-600 text-white font-bold px-5 py-3 rounded-lg transition'
                            type="submit">Add Task
                        </button>
                    </div>

                </form>

                <div className='grid md:grid-cols-2 gap-6 mt-10'>
                    <div className='bg-yellow-100 rounded-xl p-5 shadow'>

                        <h2 className='text-2xl font-bold text-red-700 mb-4'>
                            Pending Tasks </h2>
                        {taskData.length === 0 ? (<p className='text-gray-500'> No pending tasks...</p>) : (<ol className='space-y-4'>
                            {taskData.map((task) => (
                                <li key={task.id}
                                    className='bg-white border rounded-xl p-4 shadow-sm'>

                                    <div className='flex justify-between items-start gap-4'>
                                        <div>
                                            <h3 className='font-semibold text-lg text-gray-800'>
                                                {task.text}</h3>
                                            <p className='text-sm text-gray-500 mt-1'>
                                                Due: {task.dueDate || "No Date"} </p>
                                            <span className={` inline-block mt-2 px-3 py-1 text-sm rounded-full text-white
                                                        ${task.priority === "High" && "bg-red-500"}
                                                        ${task.priority === "Medium" && "bg-yellow-500"}
                                                        ${task.priority === "Low" && "bg-green-500"} `}>
                                                {task.priority} </span>

                                        </div>
                                        <div className='flex gap-2'>
                                            <button
                                                type="button"
                                                onClick={() => handleCompletion(task.id)}
                                                className='bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm'>
                                                Complete</button>

                                            <button type="button"
                                                onClick={() => handleDelete(task.id)}
                                                className='bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm'>
                                                Delete
                                            </button>

                                        </div>
                                    </div>
                                </li>))
                            }

                        </ol>
                        )}

                    </div>

                    {/* Completed Tasks */}
                    <div className='bg-gray-200 rounded-xl p-5 shadow'>

                        <h2 className='text-2xl font-bold text-green-500 mb-4'>
                            Completed Tasks
                        </h2>

                        {
                            completedTask.length === 0 ? (
                                <p className='text-gray-500'>
                                    No completed tasks...
                                </p>
                            ) : (
                                <ol className='space-y-4'>

                                    {completedTask.map((task) => (

                                        <li
                                            key={task.id}
                                            className='bg-green-100 border border-green-300 rounded-xl p-4'>
                                            <h3 className='font-semibold line-through text-gray-700'>
                                                {task.text}</h3>

                                            <p className='text-sm text-gray-500 mt-1'>
                                                Completed Successfully
                                            </p>
                                        </li>
                                    ))}

                                </ol>
                            )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdvancedTodo