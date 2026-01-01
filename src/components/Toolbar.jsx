import React from 'react';
import { useWorkflow } from '../state/WorkflowContext';
import { FiSave, FiRotateCcw, FiRotateCw } from 'react-icons/fi';
import '../styles/toolbar.css';

const Toolbar = () => {
    const { workflow, dispatch, canUndo, canRedo } = useWorkflow();

    const handleSave = () => {
        console.log("Saving Workflow:", JSON.stringify(workflow, null, 2));
        alert("Workflow saved to console! (F12 to view)");
    };

    return (
        <div className="toolbar">
            <div className="toolbar-group">
                <button
                    className="toolbar-btn"
                    onClick={() => dispatch({ type: 'UNDO' })}
                    disabled={!canUndo}
                    title="Undo"
                >
                    <FiRotateCcw /> Undo
                </button>
                <button
                    className="toolbar-btn"
                    onClick={() => dispatch({ type: 'REDO' })}
                    disabled={!canRedo}
                    title="Redo"
                >
                    <FiRotateCw /> Redo
                </button>
            </div>
            <div className="toolbar-divider"></div>
            <div className="toolbar-group">
                <button
                    className="toolbar-btn primary"
                    onClick={handleSave}
                    title="Save to Console"
                >
                    <FiSave /> Save
                </button>
            </div>
        </div>
    );
};

export default Toolbar;
