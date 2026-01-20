import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [newlyAdded, setNewlyAdded] = useState([]);
  const [pending, setPending] = useState([
    { id: 1, text: "Getting Placed" },
    { id: 2, text: "Learn Frontend" }
  ]);
  const [completed, setCompleted] = useState([
    {id: 3, text: "Selected in HCL"}
  ]);

  const [input, setInput] = useState("");
  const [globalEdit, setGlobalEdit] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bucketlist"));
    if (data) {
      setNewlyAdded(data.newlyAdded || []);
      setPending(data.pending || []);
      setCompleted(data.completed || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "bucketlist",
      JSON.stringify({ newlyAdded, pending, completed })
    );
  }, [newlyAdded, pending, completed]);

  const addItem = () => {
    if (!input.trim()) return;

    setNewlyAdded([
      ...newlyAdded,
      { id: Date.now(), text: input }
    ]);
    setInput("");
  };

  const deleteItem = (id, list, setList) => {
    setList(list.filter(item => item.id !== id));
  };

  const markCompleted = (item, fromList, setFromList) => {
    setFromList(fromList.filter(i => i.id !== item.id));
    setCompleted([...completed, item]);
  };

  const editItem = (id, list, setList) => {
    const updatedText = prompt("Edit item");
    if (!updatedText) return;

    setList(
      list.map(item =>
        item.id === id ? { ...item, text: updatedText } : item
      )
    );
  };

  return (
    <div className="page">
      <div className="app-card">
        <h1>Bucket List 2026</h1>

        <div className="top">
          <input
            type="text"
            placeholder="Add new bucket item"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button className="btn-add" onClick={addItem}>
            Add New
          </button>
          <button
            className="btn-edit"
            onClick={() => setGlobalEdit(!globalEdit)}
          >
            {globalEdit ? "Done" : "Edit"}
          </button>
        </div>

        <div className="section-new">
          <h2>Newly Added</h2>
          {newlyAdded.map(item => (
            <div className="row" key={item.id}>
              <div className="box">{item.text}</div>

              {globalEdit && (
                <>
                  <button
                    className="btn-edit"
                    onClick={() =>
                      editItem(item.id, newlyAdded, setNewlyAdded)
                    }
                  >
                    Edit
                  </button>
                  <button
                    className="btn-done"
                    onClick={() =>
                      markCompleted(item, newlyAdded, setNewlyAdded)
                    }
                  >
                    Completed
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() =>
                      deleteItem(item.id, newlyAdded, setNewlyAdded)
                    }
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        <hr />

        <div className="section-pending">
          <h2>Pending</h2>
          {pending.map(item => (
            <div className="row" key={item.id}>
              <div className="box">{item.text}</div>

              {globalEdit && (
                <>
                  <button
                    className="btn-edit"
                    onClick={() =>
                      editItem(item.id, pending, setPending)
                    }
                  >
                    Edit
                  </button>
                  <button
                    className="btn-done"
                    onClick={() =>
                      markCompleted(item, pending, setPending)
                    }
                  >
                    Completed
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() =>
                      deleteItem(item.id, pending, setPending)
                    }
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        <hr />

        <div className="section-completed">
          <h2>Completed</h2>
          {completed.map(item => (
            <div className="row" key={item.id}>
              <div className="box">{item.text}</div>

              {globalEdit && (
                <button
                  className="btn-delete"
                  onClick={() =>
                    deleteItem(item.id, completed, setCompleted)
                  }
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
