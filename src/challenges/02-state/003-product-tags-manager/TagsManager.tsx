import { useState } from "react";

function TagsManager() {
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  function addTag() {
    const normalizedTag = inputValue.trim().toLowerCase();
    if (!tags.includes(normalizedTag) && tags.length <= 5) {
      setTags([...tags, normalizedTag]);
      setInputValue("");
      setError("");
    } else {
      setError("You cannot add duplicate tags !");
    }
  }

  function deleteTag(tag: string) {
    const newTags = tags.filter((tg) => tg !== tag);
    setTags(newTags);
    setError("");
  }

  return (
    <div>
      <input
        type="text"
        name="tags"
        id="tags"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
      />

      <button
        type="button"
        disabled={inputValue.trim().length === 0 || tags.length >= 5}
        onClick={() => addTag()}
      >
        Add
      </button>

      {tags.map((tag) => (
        <div key={tag}>
          <span>{tag}</span>
          <button type="button" onClick={() => deleteTag(tag)}>
            Delete
          </button>
        </div>
      ))}

      <p>Tags: {tags.length} / 5</p>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default TagsManager;
