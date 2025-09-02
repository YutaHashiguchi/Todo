// TaskInput.tsx
interface TaskInputProps {
  value: string;
  onChange: (text: string) => void;
  onAdd: () => void;
  selectedList: 'todo' | 'doing' | 'done';
  onListChange: (list: 'todo' | 'doing' | 'done') => void;
}

export default function TaskInput({
  value, onChange, onAdd, selectedList, onListChange,
}: TaskInputProps) {
  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 bg-white/90 p-3 rounded-2xl shadow-md ring-1 ring-black/5">
        <input
          className="flex-1 rounded-xl border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
          type="text"
          placeholder="新しいタスクを入力"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <select
          className="rounded-xl border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
          value={selectedList}
          onChange={(e) => onListChange(e.target.value as 'todo' | 'doing' | 'done')}
        >
          <option value="todo">予定</option>
          <option value="doing">今日やること</option>
          <option value="done">完了</option>
        </select>
        <button
          className="rounded-xl px-4 py-2 bg-sky-600 text-white font-medium hover:bg-sky-700 active:translate-y-px transition"
          onClick={onAdd}
        >
          追加
        </button>
      </div>
    </div>
  );
}
