const TaskList = ({ tasks, users }) => {

  const getUserName = (id) => {
    const user = users.find(u => u.id === id)
    return user ? user.username : ''
  }

  return (
    <div>
      <h4>All Tasks</h4>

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
          <p>Assigned to: {getUserName(task.assigneeId)}</p>
          <p>Status: {task.status}</p>
        </div>
      ))}
    </div>
  )
}

export default TaskList