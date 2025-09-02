interface CardProps {
  text: string;
  className?: string;
  onDelete?: () => void;
  rightAdornment?: React.ReactNode; // 右上に削除ボタン等を差せる
}

export default function Card({ text, className = "", onDelete, rightAdornment }: CardProps) {
  return (
    <div className={`p-4 bg-white shadow rounded ${className}`}>
      <p>{text}</p>
      {rightAdornment}
      {onDelete && (
        <button onClick={onDelete} className="ml-2 text-red-500">
          削除
        </button>
      )}
    </div>
  );
}

