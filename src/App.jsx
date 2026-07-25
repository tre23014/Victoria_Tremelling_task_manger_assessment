import { useState, useEffect } from 'react'
import { supabase } from './services/supabase.js'
import Board from './components/board.jsx'
import CreateTask from './components/CreateTask.jsx'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function loadTasks() {
    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('id', { ascending: true })

      console.log('Supabase tasks response:', { data, error })

      if (error) {
        setError(error.message)
        setTasks([])
      } else {
        setTasks(Array.isArray(data) ? data : [])
      }
    } catch (err) {
      console.error('Failed to load tasks:', err)
      setError(err.message)
      setTasks([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    async function testUser() {
      const { data, error } = await supabase.auth.getUser()

      console.log('Current user:', data.user)
      console.log('Auth error:', error)
    }

    testUser()
    loadTasks()
  }, [])

  async function handleCreateTask(title, status) {
    const { error } = await supabase.from('tasks').insert([{ title, status }])

    if (error) {
      setError(error.message)
    } else {
      setError(null)
      await loadTasks()
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p>Keep your work moving across each stage.</p>
        <div className="task-count">
          <p>{loading ? 'Loading tasks...' : `You have ${tasks.length} tasks.`}</p>
          {error && <p className="error-message">{error}</p>}
        </div>
      </header>

      <CreateTask onCreate={handleCreateTask} />
      <Board tasks={tasks} />
    </div>
  )
}

export default App