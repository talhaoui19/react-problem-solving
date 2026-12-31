// Propleme Title = Employee Badge
// Proplem Description = Create a reusable React component that displays an employee's name, job title, and online/offline status using TypeScript props.

import EmployeeBadge from "./EmployeeBadge";

function App() {
  return (
    <div>
      <h1>Employee Badge</h1>
      <p>This is the Employee Badge component.</p>
      <EmployeeBadge name="Amine" role="Frontend Developer" isOnline={true} />
      <span>/////////////////</span>
      <EmployeeBadge name="Sara" role="UI Designer" isOnline={false} />
    </div>
  );
}

export default App;
