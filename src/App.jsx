import Tasks from "./components/Tasks";
import AddTasks from "./components/AddTasks";
import { useEffect, useState } from "react";
import { v4 } from "uuid";
//import { method } from "requests";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    //console.log("useEffect task alteradas");
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  //--È executada apenas 1x
  useEffect(() => {
    const fethtasks = async () => {
      //-- Chama api e armazena no tasks
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",

        { method: "GET" }
      );
      const data = await response.json();
      console.log(data);
    };

    fethtasks();
  }, []);

  function onTaskClick(TaskId) {
    const newTasks = tasks.map((tasks) => {
      //preciso atualizar esta tarefa
      if (tasks.id == TaskId) {
        return { ...tasks, isCompleted: !tasks.isCompleted };
      }

      //Nao preciso atualiza esta tarefa
      return tasks;
    });

    setTasks(newTasks);
  }

  function onDeleteTaskClick(TaskId) {
    const newTasks = tasks.filter((tasks) => tasks.id != TaskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTasks = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTasks]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de tarefas
        </h1>
        <AddTasks onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
