import React from 'react';
import './index.css';
import './styles/workflow.css';
import './styles/branch-node.css';
import './styles/icons.css';
import './styles/app-layout.css';
import { WorkflowProvider, useWorkflow } from './state/WorkflowContext';
import Node from './components/Node';

import Toolbar from './components/Toolbar';

const WorkflowCanvas = () => {
  const { workflow } = useWorkflow();
  return (
    <div id="canvas-area">
      <h1>Workflow Builder Canvas</h1>

      <div className="workflow-tree">
        {/* Start rendering from the root node */}
        <Node nodeId={workflow.startNodeId} />
      </div>
    </div>
  );
};

function App() {
  return (
    <WorkflowProvider>
      <div className="app-container">
        <Toolbar />
        <div style={{
          /* Simple scaling to make things look bigger as requested */
          transform: 'scale(1.1)',
          transformOrigin: 'top center',
          paddingBottom: '100px'
        }}>
          <WorkflowCanvas />
        </div>
      </div>
    </WorkflowProvider>
  );
}

export default App;
