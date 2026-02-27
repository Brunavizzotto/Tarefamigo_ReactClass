export const AddTask = () => {
  return (
    <section className="addtask">
      <form>  
        <input type= 'text' name = 'task' autocomplete = 'off' placeholder='Adicione uma tarefa' maxLength={25} className="input"/>
        <button type='submit' className="adicionar">
          <div className = "wrapper">
            <span>Adicione</span>
            <div className="circle circle-12"></div>
            <div className="circle circle-11"></div>
            <div className="circle circle-10"></div>
            <div className="circle circle-9"></div>
            <div className="circle circle-8"></div>
            <div className="circle circle-7"></div>
            <div className="circle circle-6"></div>
            <div className="circle circle-5"></div>
            <div className="circle circle-4"></div>
            <div className="circle circle-3"></div>
            <div className="circle circle-2"></div>
            <div className="circle circle-1"></div>
          </div>
        </button>
      </form>
    </section>
  )
}
