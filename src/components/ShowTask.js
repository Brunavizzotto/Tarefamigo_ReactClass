export const ShowTask = () => {
const tasks = [{id:10001, name: "Tarefa 1", time: "10:00"}, 
  {id:10002, name: "Tarefa 2", time: "12:00"}, 
  {id:10003, name: "Tarefa 3", time: "14:00"}]

  return (
    <section className="showtask">
      <div className="task">
        <div className="wrapper">
          <span className="title">Tarefas</span>
          <span className="count">{tasks.length}</span>
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </div>

      <div className="container noselect">
        <div className="canvas"></div>
          <div className="tracker tr-1"></div>
          <div className="tracker tr-2"></div>
          <div className="tracker tr-3"></div>
          <div className="tracker tr-4"></div>
          <div className="tracker tr-5"></div>
          <div className="tracker tr-6"></div>
          <div className="tracker tr-7"></div>
          <div className="tracker tr-8"></div>
          <div className="tracker tr-9"></div>
          <div className="tracker tr-10"></div>
          <div className="tracker tr-11"></div>
          <div className="tracker tr-12"></div>
          <div className="tracker tr-13"></div>
          <div className="tracker tr-14"></div>
          <div className="tracker tr-15"></div>
          <div className="tracker tr-16"></div>
          <div className="tracker tr-17"></div>
          <div className="tracker tr-18"></div>
          <div className="tracker tr-19"></div>
          <div className="tracker tr-20"></div>
          <div className="tracker tr-21"></div>
          <div className="tracker tr-22"></div>
          <div className="tracker tr-23"></div>
          <div className="tracker tr-24"></div>
          <div className="tracker tr-25"></div>
          <div id="card">
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                <span className="prompt">{task.name}</span>
                <span className="time">{task.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>  
  )
}
