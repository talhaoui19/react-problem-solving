import { useState } from "react";
import Modal from "./Modal";
import './styles.css';

function ModalPage() {
  const [isModalOpen,setIsModalOpen] = useState(false)
  return (
    <div className="App">
      <h1>React Modal Challenge</h1>
      <button onClick={null}>Open Modal</button>
      <Modal isOpen={isModalOpen} onClose={null}>
        <h2>Modal Title</h2>
        <p>This is the modal content.</p>
      </Modal>
    </div>
  );
}

export default ModalPage;
