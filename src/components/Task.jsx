export default function Task({ t, handleDone, handleDelete }) {
  return (
    <div className="flex flex-row border border-black w-full justify-between mb-2 px-3 py-2 rounded-md hover:bg-amber-200">
      <h3 className={t.done ? "line-through text-gray-300" : ""}>{t.queue}. {t.task}</h3>
      <div className="flex flex-row">
        <button onClick={() => handleDone(t.id)} className="mx-2 hover:opacity-50 cursor-pointer">✔</button>
        <button onClick={() => handleDelete(t.id)} className="hover:opacity-50 cursor-pointer">🗑</button>
      </div>
    </div>
  );
}
