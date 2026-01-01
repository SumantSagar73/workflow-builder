import React from 'react';
import AddNodeButton from '../AddNodeButton';
import NodeControls, { EditableLabel } from '../NodeControls';
import { FiPlayCircle } from 'react-icons/fi';

const StartNode = ({ node }) => {
    return (
        <div className="node-content">
            {/* Start Node has no delete button, but might have edit label? Valid to not have edit too. let's allow edit. */}
            <NodeControls nodeId={node.id} nodeType={node.type} />
            <div className="node-header">
                <span className="icon icon-start"><FiPlayCircle /></span>
                <EditableLabel nodeId={node.id} value={node.label} />
            </div>
            <AddNodeButton parentId={node.id} />
        </div>
    );
};

export default StartNode;
