// Propleme Title = Auto Saved Note
// Proplem Description = Create a reusable React component that automatically saves the user's note to local storage as they type, and restores it when the component is reloaded.

import AutoSavedNote from "./AutoSavedNote";

function Page() {
  return (
    <div>
      <h1>Auto Saved Note</h1>
      <p>This note will be automatically saved as you type.</p>

      <AutoSavedNote />
    </div>
  );
}

export default Page;
