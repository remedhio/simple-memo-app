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
    // console.log(newMemo);
    setMemos(newMemo);
    setVal('');
  }

  const deleteMemo = (id: number) => {
    const filterMemo = memos.filter((memo) => memo.id !== id)
    console.log("id:" + id + "delete");
    console.log(filterMemo);
    setMemos(filterMemo);
  }

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState<string>('');

  const editingMemo = (id: number) => {
    setEditingId(id);

    const memoToEdit = memos.find(memo => memo.id === id);
    console.log(memoToEdit);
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
    <>
      <h1>Simple Memo App</h1>
      <input
        type="text"
        placeholder="新しいメモを入力..."
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      <button onClick={() => addMemo(val)}>メモを追加</button>

      {memos.map((memo) => {
        return (
          <div key={memo.id}>
            <p>{memo.date}</p>
            {editingId === memo.id ?
              <>
                <input
                  type="text"
                  value={editingContent}
                  onChange={(e) => setEditingContent(e.target.value)}
                />
                <button onClick={() => updateMemo(editingId)}>更新する</button>
              </> :
              <>
                <p>{memo.content}</p>
                <button onClick={() => editingMemo(memo.id)}>編集する</button>
                <button onClick={() => deleteMemo(memo.id)}>削除する</button>
              </>
            }
          </div>
        )
      })}
    </>
  )
}

export default App
