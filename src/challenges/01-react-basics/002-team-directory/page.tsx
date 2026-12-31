// Propleme Title = Team Directory
// Proplem Description = Create a reusable React component that displays an employee's name, job title, and online/offline status using TypeScript props.

import TeamDirectory from "./TeamDirectory";

const Employees = [
  { id: 1, name: "Amine", role: "Frontend Developer", isOnline: true },
  { id: 2, name: "Sara", role: "UI Designer", isOnline: false },
  { id: 3, name: "Yacine", role: "Backend Developer", isOnline: true },
];

function Page() {
  return (
    <div>
      <h1>Team directory</h1>
      <p>This is the Team directory component.</p>

      {Employees.length === 0 && <p>No employees found</p>}

      {Employees.map((employee) => (
        <TeamDirectory
          key={employee.id}
          id={employee.id}
          name={employee.name}
          role={employee.role}
          isOnline={employee.isOnline}
        />
      ))}
      <span>||||||||||||||</span>
      <p>
        Number of online employees :{" "}
        {Employees.filter((employee) => employee.isOnline).length} /{" "}
        {Employees.length}
      </p>
    </div>
  );
}

export default Page;
