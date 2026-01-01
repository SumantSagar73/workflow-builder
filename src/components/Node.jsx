import React, { memo } from 'react';
import { useWorkflow } from '../state/WorkflowContext';
import { NODE_TYPES } from '../utils/constants';
import ActionNode from './nodes/ActionNode';
import BranchNode from './nodes/BranchNode';
import EndNode from './nodes/EndNode';
import StartNode from './nodes/StartNode';

const Node = ({ nodeId }) => {
    const { workflow } = useWorkflow();
    const node = workflow.nodes[nodeId];

    if (!node) return null;

    // Determine specific component based on type
    const renderNodeContent = () => {
        switch (node.type) {
            case NODE_TYPES.START:
                return <StartNode node={node} />;
            case NODE_TYPES.ACTION:
                return <ActionNode node={node} />;
            case NODE_TYPES.BRANCH:
                return <BranchNode node={node} />;
            case NODE_TYPES.END:
                return <EndNode node={node} />;
            default:
                return <div>Unknown Node Type</div>;
        }
    };

    // Get entries to preserve keys (next, true, false)
    const children = node.children
        ? Object.entries(node.children).filter(([key, id]) => id !== null)
        : [];

    return (
        <div className={`node-wrapper`}>
            <div className={`node-card node-type-${node.type.toLowerCase()}`}>
                {renderNodeContent()}
            </div>

            {/* Recursive Rendering of Children */}
            {children.length > 0 && (
                <div className="children-container">
                    <div className="connector-line"></div>

                    <div className="children-list">
                        {children.map(([key, childId]) => (
                            <div key={childId} className="child-wrapper">
                                {(key === 'true' || key === 'false') && (
                                    <div className={`connection-label label-${key}`}>
                                        {key === 'true' ? 'True' : 'False'}
                                    </div>
                                )}
                                <Node nodeId={childId} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default memo(Node);
