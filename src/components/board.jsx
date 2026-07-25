import { useState } from 'react'

export const columns = [
    { title: 'To Do', status: 'To Do' },
    { title: 'In Progress', status: 'In Progress' },
    { title: 'In Review', status: 'In Review' },
    { title: 'Done', status: 'Done' },
]

export default function Board({ tasks }) {
    const [draggedTask, setDraggedTask] = useState(null)

    function handleDragStart(task) {
        setDraggedTask(task)
    }

    async function handleDrop(newStatus) {
        if (!draggedTask) return

        console.log('Moving', draggedTask.title, 'to', newStatus)
        setDraggedTask(null)
    }

    const tasksByColumn = columns.map((column) => ({
        ...column,
        tasks: tasks.filter((task) => task.status === column.status),
    }))

    return (
        <section className="board" aria-label="Task board">
            {tasksByColumn.map((column) => (
                <div className="board-column" key={column.title}>
                    <div className="column-header">
                        <h2>{column.title}</h2>
                        <span>{column.tasks.length}</span>
                    </div>

                    <div
                        className="column-content"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleDrop(column.status)}
                    >
                        {column.tasks.length > 0 ? (
                            column.tasks.map((task) => (
                                <article
                                    className="task-card"
                                    key={task.id}
                                    draggable
                                    onDragStart={() => handleDragStart(task)}
                                >
                                    {task.title}
                                </article>
                            ))
                        ) : (
                            <p className="empty-column">No tasks yet.</p>
                        )}
                    </div>
                </div>
            ))}
        </section>
    )
}
