import { useState, useEffect } from 'react';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import TaskInput from './components/TaskInput';
import Board from './components/Board';
import logo from './assets/yaruzo_logo_yoko.png';

type Task = {
  id: string;
  text: string;
};

export default function App() {
  const [taskInput, setTaskInput] = useState('');
  const [selectedList, setSelectedList] = useState<'todo' | 'doing' | 'done'>('todo');

  const [tasks, setTasks] = useState<{
    todo: Task[];
    doing: Task[];
    done: Task[];
  }>(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      return JSON.parse(saved);
    }
    return { todo: [], doing: [], done: [] };
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (taskInput.trim() === '') return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      text: taskInput,
    };

    setTasks({
      ...tasks,
      [selectedList]: [...tasks[selectedList], newTask],
    });

    setTaskInput('');
  };

  const handleDeleteTask = (list: 'todo' | 'doing' | 'done', id: string) => {
    const updated = tasks[list].filter(task => task.id !== id);
    setTasks({
      ...tasks,
      [list]: updated,
    });
  };

  const handleDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    const sourceList = source.droppableId as keyof typeof tasks;
    const destList = destination.droppableId as keyof typeof tasks;

    const updatedSource = [...tasks[sourceList]];
    const [movedTask] = updatedSource.splice(source.index, 1);
    if (!movedTask) return;

    const updatedDest = [...tasks[destList]];
    updatedDest.splice(destination.index, 0, movedTask);

    setTasks({
      ...tasks,
      [sourceList]: updatedSource,
      [destList]: updatedDest,
    });
  };

  // App.tsx の return をこの形に
return (
  <div className="min-h-screen bg-gradient-to-r from-sky-50 via-rose-50 to-amber-50">
    <div className="py-6 flex justify-center">
        <img
          src={logo}
          alt="やる象 - YARUZO"
          className="w-auto"
        />
      </div>

    <TaskInput
      value={taskInput}
      onChange={setTaskInput}
      onAdd={handleAddTask}
      selectedList={selectedList}
      onListChange={setSelectedList}
    />

    <DragDropContext onDragEnd={handleDragEnd}>
      <Board tasks={tasks} onDelete={handleDeleteTask} />
    </DragDropContext>
  </div>
);

}
