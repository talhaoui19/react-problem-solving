import Counter from "./challenges/01-counter/Counter";
import EmployeeBadge from "./challenges/01-react-basics/001-employee-badge/App";
import TeamDirectory from "./challenges/01-react-basics/002-team-directory/page";
// import TodoList from "./challenges/TodoList";
// import Accordion from "./challenges/Accordion";

export const challenges = [
  {
    id: 1,
    title: "Counter",
    level: "Easy",
    description: "Build a counter using useState.",
    component: Counter,
  },
  {
    id: 2,
    title: "Employee Badge",
    level: "Easy",
    description: "Implement modal functionality with React.",
    component: EmployeeBadge,
  },
  {
    id: 3,
    title: "Team Directory",
    level: "Easy",
    description:
      "Create a reusable React component that displays an employee's name, job title, and online/offline status using TypeScript props.",
    component: TeamDirectory,
  },
];
