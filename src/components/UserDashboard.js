import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { getTasks, saveTasks } from '../utils/storage'

const UserDashboard = () => {
  const { currentUser } = useContext(AuthContext)
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const allTasks = getTasks()
    const userTasks = allTasks.filter(
      task => task.assigneeId === currentUser.id
    )
    setTasks(userTasks)
  }, [currentUser.id])

  const markCompleted = (taskId) => {
    const allTasks = getTasks()

    const updatedTasks = allTasks.map(task => {
      if (task.id === taskId) {
        return { ...task, status: 'Completed' }
      }
      return task
    })

    saveTasks(updatedTasks)

    const userTasks = updatedTasks.filter(
      task => task.assigneeId === currentUser.id
    )
    setTasks(userTasks)
  }

  return (
    <div style={{ padding: '20px' }}>
      <h3>User Dashboard</h3>

      {tasks.length === 0 && <p>No tasks assigned</p>}

      {tasks.map(task => (
        <div
          key={task.id}
          style={{
            border: '1px solid #ccc',
            padding: '10px',
            marginBottom: '10px',
            width: '300px'
          }}
        >
          <p><b>{task.title}</b></p>
          <p>{task.description}</p>
          <p>Status: {task.status}</p>

          {task.status !== 'Completed' && (
            <button onClick={() => markCompleted(task.id)}>
              Mark as Completed
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

export default UserDashboard