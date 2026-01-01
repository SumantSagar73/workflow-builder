import React, { useState, useEffect, useRef } from 'react';
import { useWorkflow } from '../state/WorkflowContext';
import { NODE_TYPES } from '../utils/constants'; // Import NODE_TYPES here
import '../styles/node-controls.css';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import ConfirmationModal from './ConfirmationModal';

const NodeControls = ({ nodeId, nodeType, currentLabel }) => {
    const { dispatch } = useWorkflow();
    const [isEditing, setIsEditing] = useState(false);
    const [label, setLabel] = useState(currentLabel);
    const inputRef = useRef(null);

    // Focus input when editing starts
    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);



    const handleEdit = (e) => {
        e.stopPropagation();
        setIsEditing(true);
    };

    const handleLabelChange = (e) => {
        setLabel(e.target.value);
    };

    const handleLabelSubmit = () => {
        if (label.trim() !== "") {
            dispatch({
                type: 'UPDATE_LABEL',
                payload: { nodeId, newLabel: label }
            });
        } else {
            setLabel(currentLabel); // Revert if empty
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleLabelSubmit();
        if (e.key === 'Escape') {
            setLabel(currentLabel);
            setIsEditing(false);
        }
    };

    // If editing, render just the input. This replaces the standard label in the parent.
    // Wait, NodeControls is overlay buttons, but I typically want direct label editing.
    // Let's make NodeControls handle the BUTTONS, but expose an 'isEditing' state
    // or handle the input replacement differently.
    // Actually, a cleaner way might be to have this component return the buttons AND
    // handle the input display if we pass a render prop or similar.
    // BUT, to keep it simple with existing Node structure:
    // Let's modify the Node.jsx to use this component for the *Label* rendering too?
    // No, that changes structure too much.

    // Alternative: NodeControls returns the buttons. The Node component handles the label/input switch.
    // But Node.jsx delegates to ActionNode/etc.
    // Let's make NodeControls purely the hover buttons.
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const handleDeleteClick = (e) => {
        e.stopPropagation();
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        dispatch({ type: 'DELETE_NODE', payload: { nodeId } });
        setShowDeleteModal(false);
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
    };

    return (
        <>
            <div className="node-controls">
                {nodeType !== NODE_TYPES.START && (
                    <button className="icon-btn delete" onClick={handleDeleteClick} title="Delete Node">
                        <FiTrash2 />
                    </button>
                )}
            </div>

            <ConfirmationModal
                isOpen={showDeleteModal}
                title="Delete Node?"
                message="Are you sure you want to remove this step? This cannot be undone."
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />
        </>
    );
};

// We'll export a separate EditableLabel component for reuse
export const EditableLabel = ({ nodeId, value }) => {
    const { dispatch } = useWorkflow();
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState(value);
    const inputRef = useRef(null);

    useEffect(() => {
        setText(value);
    }, [value]);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const submit = () => {
        if (text.trim()) {
            dispatch({ type: 'UPDATE_LABEL', payload: { nodeId, newLabel: text } });
        } else {
            setText(value);
        }
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <input
                ref={inputRef}
                className="node-label-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onBlur={submit}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') submit();
                    if (e.key === 'Escape') {
                        setText(value);
                        setIsEditing(false);
                    }
                }}
                onClick={(e) => e.stopPropagation()}
            />
        );
    }

    return (
        <span
            className="label"
            onDoubleClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
            title="Double click to edit"
        >
            {value}
        </span>
    );
};

export default NodeControls;
