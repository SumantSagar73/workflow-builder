import React, { useState, useRef, useEffect } from 'react';
import { useWorkflow } from '../state/WorkflowContext';
import { NODE_TYPES } from '../utils/constants';
import { FiPlus, FiZap, FiGitBranch, FiStopCircle } from 'react-icons/fi';
import '../styles/add-button.css';

const AddNodeButton = ({ parentId, branchKey = null }) => {
    const { dispatch } = useWorkflow();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    const toggleMenu = (e) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    const addNode = (type) => {
        dispatch({
            type: 'ADD_NODE',
            payload: {
                parentId,
                nodeType: type,
                branchKey
            }
        });
        setIsOpen(false);
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="add-node-wrapper" ref={menuRef}>
            <button className="add-btn" onClick={toggleMenu} title="Add Step">
                <FiPlus />
            </button>

            {isOpen && (
                <div className="add-menu">
                    <button onClick={() => addNode(NODE_TYPES.ACTION)}>
                        <FiZap className="menu-icon" /> Action
                    </button>
                    <button onClick={() => addNode(NODE_TYPES.BRANCH)}>
                        <FiGitBranch className="menu-icon" /> Condition
                    </button>
                    <button onClick={() => addNode(NODE_TYPES.END)}>
                        <FiStopCircle className="menu-icon" /> End
                    </button>
                </div>
            )}
        </div>
    );
};

export default AddNodeButton;
