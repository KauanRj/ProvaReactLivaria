import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main className="p-4" >
      <div className="mx-auto flex justify-between w-355 items-center  gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
        <div>
          <h1 className="text-2xl font-bold">Painel do aluno</h1>
          <p className="text-gray-500">Acompanhe suas tarefas, materias e progresso da semana</p>
        </div>
        <div >
          <button className="bg-blue-800 text-white hover:bg-blue-600 p-1.5 rounded-2xl  text-sm">Nova tarefa</button>
        </div>
      </div>
          

      <div className="flex justify-between p-4">
        <div className="mx-auto border-l-4 border-blue-500 flex-col justify-items-start w-100 items-center  gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
            <h1 className="text-sm  text-gray-500">Tarefas</h1>

            <p className="font-bold text-2xl">12</p>

            <p className="text-blue-500">4 para hoje</p>
          
          </div>

          <div className="mx-auto border-l-4 border-green-500 flex-col justify-items-start w-100 items-center  gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
            <h1 className="text-sm  text-gray-500">Concluidas</h1>

            <p className="font-bold text-2xl">8</p>

            <p className="text-green-500">Bom desempenho</p>
          
          </div>


          <div className="mx-auto border-l-4 border-red-500 flex-col justify-items-start w-100 items-center  gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
            <h1 className="text-sm  text-gray-500">Pendentes</h1>

            <p className="font-bold text-2xl">4</p>

            <p className="text-red-500">Atenção necessária</p>
          
          </div>
      </div>

      <div className="flex justify-between p-4">

        <div className="  mx-auto  w-190 items-center  gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
          <h1 className="text-2xl font-bold p-3">Atividades Recentes</h1>

          <div className="border-b-2 p-1.5 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold">Revisar conteúdo de React</h2>
              <p className="text-gray-500">Programação Web</p>
            </div>
            

           <div>
             <button className="bg-blue-200 text-blue-700 rounded-2xl p-1">Hoje</button>
           </div>
          </div>

          <div className="border-b-2 p-1.5 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold">Entregar exercícios de Tailwind</h2>
              <p className="text-gray-500">Interface Web</p>
            </div>
            
            <div>
             <button className="bg-orange-200 text-orange-700 rounded-2xl p-1">Amanhã</button>
           </div>

          </div>
          
          <div className="border-b-2 p-1.5 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold">Estudar componentes</h2>
              <p className="text-gray-500">React Básico</p>
            </div>

            <div>
             <button className="bg-green-200 text-green-700 rounded-2xl p-1">Concluido</button>
           </div>
            
          </div>
          

          <div className="p-1.5 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold">Montar a página responsiva</h2>
              <p className="text-gray-500">Projeto Prático</p>
            </div>  

            <div>
             <button className="bg-red-200 text-red-700 rounded-2xl p-1">Pendente</button>
           </div>
          </div>

        </div>

        <div className=" text-white mx-auto flex-col   w-150  gap-x-4 rounded-xl bg-gray-900 p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
          
          <div>
            <h1 className="text-2xl font-bold">Progresso Semanal</h1>
            <p>Você completou boa parte das atividades planejadas para esta semana</p>
          </div>
          

          <div className="p-3">

            <div className="flex justify-between">
              <h1 className="font-bold ">Conclusão</h1>
              <p className="font-bold ">70%</p>
            </div>
            

            <div className="h-5 p-3 rounded-2xl bg-linear-to-r from-blue-800  from-70% to-gray-800 to-30%"></div>

          </div>
          
          
          <div>
            <button className=" rounded-2xl bg-white text-black  w-130 p-2 text-center font-bold">Ver relatório</button>
          </div>
          
        </div>




      </div>
    </main>
  );
}

