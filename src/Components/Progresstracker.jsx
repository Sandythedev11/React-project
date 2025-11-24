export default function Progresstracker({ tasks}) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
  return (
    <div className="progress-tracker">
      <p className="task-counter">
        {tasks.filter(t => t.completed).length} completed of {tasks.length} tasks
      </p>


      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  )
}