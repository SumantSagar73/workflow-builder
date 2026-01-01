import React, { createContext, useContext, useReducer } from 'react';
import { initialWorkflow, workflowReducer } from './workflowReducer';
import { withHistory } from './history';

const WorkflowContext = createContext(null);

export const WorkflowProvider = ({ children }) => {
    // Use the enhanced reducer
    const [state, dispatch] = useReducer(
        withHistory(workflowReducer, initialWorkflow),
        // Initialize state correctly for history
        { past: [], present: initialWorkflow, future: [] }
    );

    const { present: workflow, past, future } = state;
    const canUndo = past.length > 0;
    const canRedo = future.length > 0;

    return (
        <WorkflowContext.Provider value={{ workflow, dispatch, canUndo, canRedo }}>
            {children}
        </WorkflowContext.Provider>
    );
};

export const useWorkflow = () => {
    const context = useContext(WorkflowContext);
    if (!context) {
        throw new Error('useWorkflow must be used within a WorkflowProvider');
    }
    return context;
};
