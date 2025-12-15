import { useState, useEffect } from 'react'
import { useDrag, useDrop } from 'react-dnd'
import { getUsers, getTasks, saveTasks } from '../utils/storage'

const TaskItem = ({ task }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'TASK',
    item: { id: task.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  }))

  return (
    <div
      ref={drag}
      style={{
        padding: '8px',
        marginBottom: '8px',
        border: '1px solid #ccc',
        backgroundColor: '#f9f9f9',
        opacity: isDragging ? 0.5 : 1
      }}
    >
      <p><b>{task.title}</b></p>
      <p>Status: {task.status}</p>
    </div>
  )
}

const UserBox = ({ user, onDropTask }) => {
  const [, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item) => {
      onDropTask(item.id, user.id)
    }
  }))

  return (
    <div
      ref={drop}
      style={{
        border: '1px solid black',
        padding: '10px',
        marginBottom: '10px'
      }}
    >
      {user.username}
    </div>
  )
}

const AdminDashboard = () => {
  const [tasks, setTasks] = useState([])
  const [users, setUsers] = useState([])

  useEffect(() => {
    setTasks(getTasks())
    setUsers(getUsers().filter(u => u.role === 'user'))
  }, [])

  const handleDropTask = (taskId, userId) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        return { ...task, assigneeId: userId }
      }
      return task
    })

    setTasks(updatedTasks)
    saveTasks(updatedTasks)
  }

  return (
    <div style={{ display: 'flex', padding: '20px', gap: '40px' }}>
      <div>
        <h4>Tasks (Drag)</h4>
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>

      <div>
        <h4>Users (Drop Here)</h4>
        {users.map(user => (
          <UserBox
            key={user.id}
            user={user}
            onDropTask={handleDropTask}
          />
        ))}
      </div>
    </div>
  )
}

export default AdminDashboard