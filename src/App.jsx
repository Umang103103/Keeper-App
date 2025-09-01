import React from "react";
import "./App.css";
import Header from "./Components/Header";
import Note from "./Components/Note";
import CreateArea from "./Components/CreateArea";
import Footer from "./Components/Footer";
import { useState } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  function addNotes(note) {
    setNotes((prevValue) => {
      return [...prevValue, note];
    });
  }
  function handleDelete(id) {
    setNotes((prevValue) => {
      return prevValue.filter((item, index) => {
        return index !== id;
      });
    });
  }
  return (
    <div>
      <Header />
      <CreateArea addNotes={addNotes} />
      {notes.map((item, index) => {
        return (
          <Note
            key={index}
            id={index}
            title={item.title}
            content={item.content}
            onDelete={handleDelete}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
<Note key={1} title="Note title" content="Note content" />;
