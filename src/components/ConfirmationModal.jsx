import React from 'react';
import ReactDOM from 'react-dom';
import '../styles/modal.css';

const ConfirmationModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    // Stop propagation on overlay click if we want to dismiss, but let's just make it modal
    // Handling click on overlay to close is good UX
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onCancel();
        }
    };

    return ReactDOM.createPortal(
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h3 className="modal-title">{title}</h3>
                <p className="modal-message">{message}</p>
                <div className="modal-actions">
                    <button className="modal-btn cancel" onClick={onCancel}>
                        Cancel
                    </button>
                    <button className="modal-btn confirm" onClick={onConfirm}>
                        Delete
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default ConfirmationModal;
