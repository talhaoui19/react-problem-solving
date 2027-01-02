import EmployeeBadge from "./challenges/01-react-basics/001-employee-badge/page";
import TeamDirectory from "./challenges/01-react-basics/002-team-directory/page";
import ProductList from "./challenges/01-react-basics/003-product-stock-list/page";
import OrderList from "./challenges/01-react-basics/004-order-summary/page";
import QuantitySelector from "./challenges/02-state/001-quantity-selector/page";
import ProductSearch from "./challenges/02-state/002-live-product-search/page";
import TagsManager from "./challenges/02-state/003-product-tags-manager/page";
import ShoppingCart from "./challenges/02-state/004-shopping-cart/page";
import AddProductForm from "./challenges/02-state/005-add-product-form/page";
import AutoSavedNote from "./challenges/03-react-hooks/001-auto-saved-note/page";
import CountDown from "./challenges/03-react-hooks/002-flash-sale-countdown/page";

export const challenges = [
  {
    id: 1,
    title: "Employee Badge",
    level: "Easy",
    description: "Implement modal functionality with React.",
    component: EmployeeBadge,
  },
  {
    id: 2,
    title: "Team Directory",
    level: "Easy",
    description:
      "Create a reusable React component that displays an employee's name, job title, and online/offline status using TypeScript props.",
    component: TeamDirectory,
  },
  {
    id: 3,
    title: "Product Stock List",
    level: "Easy",
    description:
      "Create a reusable React component that displays a list of products with their name, price, and stock status using TypeScript props.",
    component: ProductList,
  },
  {
    id: 4,
    title: "Order Summary",
    level: "Easy",
    description:
      "Create a reusable React component that displays a list of orders with their customer, amount, and status using TypeScript props.",
    component: OrderList,
  },
  {
    id: 5,
    title: "Quantity Selector",
    level: "Easy",
    description:
      "Create a reusable React component that allows users to select a quantity for a product.",
    component: QuantitySelector,
  },
  {
    id: 6,
    title: "Live Product Search",
    level: "Easy",
    description:
      "Create a reusable React component that allows users to search for products in real-time.",
    component: ProductSearch,
  },
  {
    id: 7,
    title: "Product Tags Manager",
    level: "Easy",
    description:
      "Create a reusable React component that allows users to manage product tags.",
    component: TagsManager,
  },
  {
    id: 8,
    title: "Shopping Cart",
    level: "Medium",
    description:
      "Create a reusable React component that allows users to add products to a shopping cart and manage the quantities of each product in the cart.",
    component: ShoppingCart,
  },
  {
    id: 9,
    title: "Add Product Form",
    level: "Medium",
    description:
      "Create a reusable React component that allows users to add new products to the inventory.",
    component: AddProductForm,
  },
  {
    id: 10,
    title: "Auto Saved Note",
    level: "Easy",
    description:
      "Create a reusable React component that allows users to write notes and automatically saves them to local storage.",
    component: AutoSavedNote,
  },
  {
    id: 11,
    title: "Flash Sale Countdown",
    level: "Medium",
    description:
      "Create a reusable React component that displays a countdown timer for a flash sale. The component should accept a prop for the number of seconds to count down from and display the remaining time in seconds. When the countdown reaches zero, it should display a message indicating that the sale has ended.",
    component: CountDown,
  },
];
