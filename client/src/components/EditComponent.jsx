import { useState } from "react";

const EditComponent = (props) => {
  const { res, handleRemove, handleUpdate } = props;
  const { id, name, score } = res;
  const [edit, setEdit] = useState(false);
  const [newName, setNewName] = useState(name);
  const [newScore, setNewScore] = useState(score);

  const handleNewName = (e) => {
    const val = e.target.value;
    setNewName(val);
  };

  const handleNewScore = (e) => {
    const val = e.target.value;
    setNewScore(val);
  };

  const editElement = () => {
    setEdit((edit) => !edit);
  };

  const updateData = () => {
    const newObj = { name: newName, score: newScore };
    handleUpdate(id, newObj);
    setEdit(false);
  };

  const removeData = () => {
    handleRemove(id);
    setEdit(false);
  };

  return (
    <>
      <td>
        <button onClick={removeData} className="remove-button">
          Remove
        </button>
        <button onClick={editElement} className="edit-button">
          {edit ? "Cancel" : "Edit"}
        </button>
      </td>
      {edit ? (
        <>
          <td>
            <input
              type="text"
              placeholder="Enter name"
              onChange={handleNewName}
              value={newName}
              className="input-field-edit"
            />
            <input
              type="number"
              min={0}
              placeholder="Enter score"
              value={newScore}
              onChange={handleNewScore}
              className="input-field-edit"
            />
            <button onClick={updateData} className="update-button">
              Update
            </button>
          </td>
        </>
      ) : (
        <>
          <td>{name}</td>
          <td>{score}</td>
        </>
      )}
    </>
  );
};

export default EditComponent;
