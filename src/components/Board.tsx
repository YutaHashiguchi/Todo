// Board.tsx
type Task = { id: string; text: string };

interface BoardProps {
  tasks: {
    todo: Task[];
    doing: Task[];
    done: Task[];
  };
  onDelete: (list: 'todo' | 'doing' | 'done', id: string) => void;
}

import Column from './Column';

export default function Board({ tasks, onDelete }: BoardProps) {
  return (
    <div className="px-4">
      <div className="flex flex-col md:flex-row gap-6 overflow-x-auto pb-8">
        <Column title="予定"        tasks={tasks.todo}  listKey="todo"  onDelete={onDelete} />
        <Column title="今日やること" tasks={tasks.doing} listKey="doing" onDelete={onDelete} />
        <Column title="完了"        tasks={tasks.done}  listKey="done"  onDelete={onDelete} />
      </div>
    </div>
  );
}
