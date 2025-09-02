import { Droppable, Draggable } from '@hello-pangea/dnd';
import { TrashIcon } from '@heroicons/react/24/outline';

type Task = { id: string; text: string };

interface ColumnProps {
  title: string;
  tasks: Task[];
  listKey: 'todo' | 'doing' | 'done';
  onDelete: (list: 'todo' | 'doing' | 'done', id: string) => void;
}

const headerColors: Record<ColumnProps["listKey"], string> = {
  todo: "from-sky-500 to-sky-400",
  doing: "from-amber-500 to-amber-400",
  done: "from-emerald-500 to-emerald-400",
};

export default function Column({ title, tasks, listKey, onDelete }: ColumnProps) {
  return (
    <div className="w-80 flex-shrink-0">
      {/* カラム全体をカード風に */}
      <div className="rounded-2xl bg-white/90 shadow-lg overflow-hidden backdrop-blur">
        
        {/* ヘッダー */}
        <div
          className={`px-4 py-3 bg-gradient-to-r ${headerColors[listKey]} text-white flex items-center justify-between`}
        >
          <h2 className="font-semibold">{title}</h2>
          <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>

        {/* タスクリスト */}
        <Droppable droppableId={listKey}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`p-3 space-y-3 transition ${
                snapshot.isDraggingOver ? "bg-gray-50" : ""
              }`}
            >
              {tasks.map((task, index) => (
                <Draggable key={task.id} draggableId={task.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`relative bg-white rounded-lg shadow-sm px-3 py-2 hover:shadow-md transition ${
                        snapshot.isDragging ? "shadow-lg" : ""
                      }`}
                    >
                      <button
                        aria-label="削除"
                        onClick={() => onDelete(listKey, task.id)}
                        className="absolute right-2 top-2 p-1 rounded hover:bg-gray-100"
                      >
                        <TrashIcon className="w-4 h-4 text-gray-500" />
                      </button>
                      <p className="text-gray-800">{task.text}</p>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  );
}
