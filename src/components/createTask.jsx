import { useState } from 'react'

export default function CreateTask({ onCreate }) {
    const [title, setTitle] = useState('')
    const [status, setStatus] = useState('To Do')

    async function handleSubmit(e) {
        e.preventDefault()

        if (!title.trim()) return

        await onCreate(title.trim(), status)
        setTitle('')
        setStatus('To Do')
    }

    return (
        <form className="create-task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                placeholder="New task title"
                onChange={(e) => setTitle(e.target.value)}
            />

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="In Review">In Review</option>
                <option value="Done">Done</option>
            </select>

            <button type="submit">Create Task</button>
        </form>
    )
}
