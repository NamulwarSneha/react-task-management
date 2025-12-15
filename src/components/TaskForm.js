const TaskForm = ({
  title,
  description,
  assigneeId,
  users,
  onTitleChange,
  onDescriptionChange,
  onAssigneeChange,
  onSubmit
}) => {
  return (
    <form onSubmit={onSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={onTitleChange}
        style={{ display: 'block', marginBottom: '10px', width: '300px' }}
      />

      <textarea
        placeholder="Task description"
        value={description}
        onChange={onDescriptionChange}
        style={{ display: 'block', marginBottom: '10px', width: '300px' }}
      />

      <select
        value={assigneeId}
        onChange={onAssigneeChange}
        style={{ display: 'block', marginBottom: '10px', width: '300px' }}
      >
        <option value="">Select User</option>
        {users.map(user => (
          <option key={user.id} value={user.id}>
            {user.username}
          </option>
        ))}
      </select>

      <button type="submit">Add Task</button>
    </form>
  )
}

export default TaskForm