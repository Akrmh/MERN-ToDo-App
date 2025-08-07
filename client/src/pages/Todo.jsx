import React, { useState } from 'react'
import Input from '../components/Input'
import Button from '../components/Button'

const Todo = () => {

    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState([]);
    
    const handleSubmit = (e) =>{
        e.preventDefault();
        if(task.trim === '') return

        setTasks([...tasks, task]);
        setTask('');
    }

  return (
    <main>
        <h1 className='text-blue text-center text-3xl font-bold mt-9'>Welcome to your work area</h1>

        <form
        onSubmit={handleSubmit}
        className='w-1/2 mx-auto mt-5 p-5 border rounded-md border-primary'>
            <h2 className='text-center text-xl text-blue'>Inter your task below and submit it</h2>
            <div className='flex flex-col gap-3 mt-2'>
                <Input
                 placeholder={'Inter your task here'}
                 id={'task'}
                 value={task}
                 onChange={(e)=>setTask(e.target.value)} />
                <Button type={'submit'} buttonText={'submit'} />
            </div>
        </form>

        <ul>
            {
                tasks.map((item, index) => (
                    <li key={index}>
                        {item}
                    </li>
                ))
            }
        </ul>
    </main>
  )
}

export default Todo