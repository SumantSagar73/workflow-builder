import React from 'react';
import AddNodeButton from '../AddNodeButton';
import NodeControls, { EditableLabel } from '../NodeControls';
import { FiZap } from 'react-icons/fi';

const ActionNode = ({ node }) => {
    return (
        <div className="node-content">
            <NodeControls nodeId={node.id} nodeType={node.type} />
            <div className="node-header">
                <span className="icon icon-action"><FiZap /></span>
                <EditableLabel nodeId={node.id} value={node.label} />
            </div>
            <AddNodeButton parentId={node.id} />
        </div>
    );
};

export default ActionNode;
