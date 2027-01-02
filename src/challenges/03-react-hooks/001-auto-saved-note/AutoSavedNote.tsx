import { useEffect, useState } from "react";

function AutoSavedNote() {
  const [note, setNote] = useState<string>(() => {
    return localStorage.getItem("note") || "";
  });

  useEffect(() => {
    localStorage.setItem("note", note);

    document.title = `Note (${note.length})`;
  }, [note]);

  return (
    <div>
      <label htmlFor="note">Note : </label>
      <br />
      <textarea
        name="note"
        id="note"
        value={note}
        onChange={(event) => setNote(event.target.value)}
      ></textarea>
      <p>Characters: {note.length}</p>

      <button
        type="button"
        disabled={note.length === 0}
        onClick={() => setNote("")}
      >
        Clear
      </button>
    </div>
  );
}

export default AutoSavedNote;
