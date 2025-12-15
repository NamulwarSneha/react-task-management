import { useDrop } from 'react-dnd'

const UserItem = ({ user, onDropTask }) => {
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

const UserList = ({ users, onDropTask }) => {
  return (
    <div>
      <h4>Users</h4>
      {users.map(user => (
        <UserItem
          key={user.id}
          user={user}
          onDropTask={onDropTask}
        />
      ))}
    </div>
  )
}

export default UserList