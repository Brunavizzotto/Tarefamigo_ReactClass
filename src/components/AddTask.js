export const AddTask = () => {
  return (
    <section className="addtask">
      <form>  
        <input type= 'text' name = 'task' autocomplete = 'off' placeholder='Adicione uma tarefa' maxLength={25} className="input"/>
        <button type='submit' className="adicionar">
          <div class = "wrapper">
            <span>Adicione</span>
            <div class="circle circle-12"></div>
            <div class="circle circle-11"></div>
            <div class="circle circle-10"></div>
            <div class="circle circle-9"></div>
            <div class="circle circle-8"></div>
            <div class="circle circle-7"></div>
            <div class="circle circle-6"></div>
            <div class="circle circle-5"></div>
            <div class="circle circle-4"></div>
            <div class="circle circle-3"></div>
            <div class="circle circle-2"></div>
            <div class="circle circle-1"></div>
          </div>
        </button>
      </form>
    </section>
  )
}
