import { memo, useState } from "react";

interface Memo {
  id: number,
  content: string,
  date: string
}

function App() {
  const [val, setVal] = useState<string>('');

  const [memos, setMemos] = useState<Memo[]>([
    // {
    //   id: 1,
    //   content: "ここにメモの内容",
    //   date: "2026/01/10",
    // },
    // {
    //   id: 2,
    //   content: "ここにメモの内容",
    //   date: "2026/01/11",
    // },
  ]);
  const addMemo = (val: string): void => {
    const newMemo = [...memos, {
      id: Math.max(...memos.map(m => m.id), 0) + 1,
      content: val,
      date: new Date().toLocaleDateString('ja-jp')
    }];
    setMemos(newMemo);
    setVal('');
  }

  const deleteMemo = (id: number) => {
    const filterMemo = memos.filter((memo) => memo.id !== id);
    if (confirm("メモを削除してもよろしいですか？")) {
      setMemos(filterMemo);
    }
  }

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState<string>('');

  const editingMemo = (id: number) => {
    setEditingId(id);

    const memoToEdit = memos.find(memo => memo.id === id);
    if (memoToEdit) {
      setEditingContent(memoToEdit.content);
    }
  }

  const updateMemo = (id: number) => {
    const updateMemos = memos.map(memo => {
      if (memo.id === id) {
        return {
          ...memo,
          content: editingContent
        };
      }
      return memo;
    })
    setMemos(updateMemos);
    setEditingId(null);
    setEditingContent('');
  }

  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold font-sans mb-4">Simple Memo App</h1>
      <input
        type="text"
        placeholder="新しいメモを入力..."
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="border-2 border-gray-300 rounded-md p-2 block mb-4"
      />
      <button onClick={() => addMemo(val)} className="bg-blue-500 text-white rounded-md p-2 mb-8">メモを追加</button>

      <div>
        {memos.map((memo) => {
          return (
            <div key={memo.id} className="border-2 border-gray-300 rounded-md p-2 mb-4">
              <p>{memo.date}</p>
              {editingId === memo.id ?
                <>
                  <input
                    type="text"
                    value={editingContent}
                    onChange={(e) => setEditingContent(e.target.value)}
                    className="border-2 border-gray-300 rounded-md p-2 block mb-4"
                  />
                  <button className="bg-green-500 text-white rounded-md p-2" onClick={() => updateMemo(editingId)}>更新する</button>
                </>
                :
                <>
                  <p className="p-2 block mb-4">{memo.content}</p>
                  <button className="bg-blue-500 text-white rounded-md p-2 mr-2" onClick={() => editingMemo(memo.id)}>編集する</button>
                  <button className="bg-red-500 text-white rounded-md p-2" onClick={() => deleteMemo(memo.id)}>削除する</button>
                </>
              }
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App
