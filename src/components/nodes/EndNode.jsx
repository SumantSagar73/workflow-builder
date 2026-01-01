import React from 'react';
import NodeControls, { EditableLabel } from '../NodeControls';
import { FiStopCircle } from 'react-icons/fi';

const EndNode = ({ node }) => {
    return (
        <div className="node-content">
            <NodeControls nodeId={node.id} nodeType={node.type} />
            <div className="node-header">
                <span className="icon icon-end"><FiStopCircle /></span>
                <EditableLabel nodeId={node.id} value={node.label} />
            </div>
        </div>
    );
};

export default EndNode;
