import React from 'react';
import AddNodeButton from '../AddNodeButton';
import NodeControls, { EditableLabel } from '../NodeControls';
import { FiGitBranch } from 'react-icons/fi';

const BranchNode = ({ node }) => {
  return (
    <div className="node-content">
      <NodeControls nodeId={node.id} nodeType={node.type} />
      <div className="node-header">
        <span className="icon icon-branch"><FiGitBranch /></span>
        <EditableLabel nodeId={node.id} value={node.label} />
      </div>
      <div className="branch-controls">
        <div className="branch-slot"><AddNodeButton parentId={node.id} branchKey="true" /></div>
        <div className="branch-slot"><AddNodeButton parentId={node.id} branchKey="false" /></div>
      </div>
    </div>
  );
};

export default BranchNode;
