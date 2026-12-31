// Modal.jsx

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" data-testid="modal-overlay">
      <div className="modal-content" role="dialog" aria-modal="true">
        <button className="close-button" aria-label="Close" onClick={onClose}>
          X
        </button>
        {children}
      </div>
    </div>
  );
}

export default Modal;
