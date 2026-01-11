import { memo, useState } from "react";

interface Memo {
  id: number,
  content: string,
  date: string
}

interface Reply {
  id: number;
  content: string;
  date: string;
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

  // 各メモごとにリプライ入力フィールドの表示状態を管理
  const [showingReplyInput, setShowingReplyInput] = useState<number | null>(null)

  // 各メモごとにリプライ入力値を管理
  const [replyInputs, setReplyInputs] = useState<Record<number, string>>({});

  const addReplyFields = (memoId: number) => {
    if (showingReplyInput === memoId) {
      // 既に表示されている場合は非表示にする
      setShowingReplyInput(null);
      setReplyInputs(prev => {
        const newInputs = { ...prev };
        delete newInputs[memoId];
        return newInputs;
      });
    } else {
      setShowingReplyInput(memoId);
      setReplyInputs(prev => ({ ...prev, [memoId]: '' }));
    }
  }

  const addReply = (memoId: number) => {
    const replyContent = replyInputs[memoId] || '';
    if (!replyContent.trim()) return;

    const updateMemos = memos.map(memo => {
      if (memo.id === memoId) {
        const replies = memo.replies || [];
        const newReply: Reply = {
          id: Math.max(...replies.map(r => r.id), 0) + 1,
          content: replyContent,
          date: new Date().toLocaleDateString('ja-jp')
        };
        return {
          ...memo,
          replies: [...replies, newReply]
        };
      }
      return memo;
    });
    setMemos(updateMemos);
    // リプライ入力フィールドを非表示にして、入力値をクリア
    setShowingReplyInput(null);
    setReplyInputs(prev => {
      const newInputs = { ...prev };
      delete newInputs[memoId];
      return newInputs;
    });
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
                  <div className="flex justify-between">
                    <p className="p-2 block mb-4">{memo.content}</p>
                    <div className="mb-4">
                      <button className="bg-blue-500 text-white rounded-md p-2 mr-2" onClick={() => editingMemo(memo.id)}>編集する</button>
                      <button className="bg-red-500 text-white rounded-md p-2" onClick={() => deleteMemo(memo.id)}>削除する</button>
                    </div>
                  </div>
                  <button className="bg-gray-500 text-white rounded-md p-2 block" onClick={() => addReplyFields(memo.id)}>返信する</button>

                  {/* リプライ入力フィールド（条件付きレンダリング） */}
                  {showingReplyInput === memo.id && (
                    <>
                      <input
                        type="text"
                        placeholder="リプライを入力..."
                        value={replyInputs[memo.id] || ''}
                        onChange={(e) => setReplyInputs(prev => ({ ...prev, [memo.id]: e.target.value }))}
                        className="border-2 border-gray-300 rounded-md p-2 block mb-2 mt-2"
                      />
                      <button onClick={() => addReply(memo.id)} className="bg-blue-500 text-white rounded-md p-2 mb-4">リプライを送信する</button>
                    </>
                  )}

                  {/* リプライの表示 */}
                  {memo.replies && memo.replies.length > 0 && (
                    <div className="mt-4 ml-4 border-l-2 border-gray-300 pl-4">
                      {memo.replies.map((reply) => (
                        <div key={reply.id} className="mb-2">
                          <p className="text-sm text-gray-600">{reply.date}</p>
                          <p className="text-gray-800">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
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
