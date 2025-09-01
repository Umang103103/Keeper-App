import React from "react";

function Note(props) {
  function handleClicked() {
    props.onDelete(props.id);
  }
  return (
    <div className="note">
      <h1>{props.title}</h1>
      <p>{props.content}</p>
      <button onClick={handleClicked}>DELETE</button>
    </div>
  );
}

export default Note;
