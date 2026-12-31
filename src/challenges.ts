import Counter from "./challenges/01-counter/Counter";
import EmployeeBadge from "./challenges/01-react-basics/001-employee-badge/App";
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
];
