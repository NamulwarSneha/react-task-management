export const getUsers = () => {
    const users = localStorage.getItem('users')
    if (users) {
        return JSON.parse(users)
    }
    return []
}

export const savedUser = (users) => {
    localStorage.setItem('users', JSON.stringify(users))
}

export const getTasks = () =>{
    const tasks = localStorage.getItem('tasks')
    if (tasks) {
        return JSON.parse(tasks)
    }
    return []
}

export const saveTasks = (tasks) =>{
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

export const initializeData = () => {
  const users = localStorage.getItem('users')
  if (!users) {
    const defaultUsers = [
      { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
      { id: 2, username: 'user1', password: 'user123', role: 'user' },
      { id: 3, username: 'user2', password: 'user123', role: 'user' }
    ]
    localStorage.setItem('users', JSON.stringify(defaultUsers))
  }

  const tasks = localStorage.getItem('tasks')
  if (!tasks) {
    localStorage.setItem('tasks', JSON.stringify([]))
  }
}