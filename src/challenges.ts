import Counter from "./challenges/01-counter/Counter";
import EmployeeBadge from "./challenges/01-react-basics/001-employee-badge/page";
import TeamDirectory from "./challenges/01-react-basics/002-team-directory/page";
import ProductList from "./challenges/01-react-basics/003-product-stock-list/page";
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
  {
    id: 4,
    title: "Product Stock List",
    level: "Easy",
    description:
      "Create a reusable React component that displays a list of products with their name, price, and stock status using TypeScript props.",
    component: ProductList,
  },
];
