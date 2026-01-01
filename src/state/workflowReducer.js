import { NODE_TYPES } from '../utils/constants';
import { generateId } from '../utils/idGenerator';

// Initial workflow state
export const initialWorkflow = {
    startNodeId: "start",
    nodes: {
        "start": {
            id: "start",
            type: NODE_TYPES.START,
            label: "Start",
            children: {
                next: null
            }
        }
    }
};

export function workflowReducer(state, action) {
    switch (action.type) {
        case 'ADD_NODE': {
            const { parentId, nodeType, branchKey } = action.payload;
            const newNodeId = generateId();

            // Define new node structure
            let newNode = {
                id: newNodeId,
                type: nodeType,
                label: nodeType === NODE_TYPES.ACTION
                    ? 'New Action'
                    : nodeType === NODE_TYPES.BRANCH
                        ? 'New Condition'
                        : 'End',
                children: {}
            };

            // Set up children based on type
            if (nodeType === NODE_TYPES.ACTION) {
                newNode.children = { next: null };
            } else if (nodeType === NODE_TYPES.BRANCH) {
                newNode.children = { true: null, false: null };
            }

            // Get parent node to handle insertion logic
            const parentNode = state.nodes[parentId];

            // Determine the connection key (e.g., 'next', 'true', 'false')
            // If branchKey is provided, use it (for Branch nodes)
            // Otherwise default to 'next' (for Start/Action nodes)
            const connectionKey = branchKey || 'next';

            // Get the current child at that position (to preserve flow)
            const existingChildId = parentNode.children[connectionKey];

            // Logic: Parent -> NewNode -> OldChild
            if (existingChildId) {
                if (nodeType === NODE_TYPES.ACTION) {
                    newNode.children.next = existingChildId;
                }
                else if (nodeType === NODE_TYPES.BRANCH) {
                    newNode.children.true = existingChildId;
                }
            }

            return {
                ...state,
                nodes: {
                    ...state.nodes,
                    [newNodeId]: newNode,
                    [parentId]: {
                        ...parentNode,
                        children: {
                            ...parentNode.children,
                            [connectionKey]: newNodeId
                        }
                    }
                }
            };
        }

        case 'DELETE_NODE': {
            const { nodeId } = action.payload;

            // 1. Find the parent of the node to delete
            let parentId = null;
            let parentConnectionKey = null;

            for (const [id, node] of Object.entries(state.nodes)) {
                for (const [key, childId] of Object.entries(node.children)) {
                    if (childId === nodeId) {
                        parentId = id;
                        parentConnectionKey = key;
                        break;
                    }
                }
                if (parentId) break;
            }

            if (!parentId) return state; // Can't delete start node or orphan

            const nodeToDelete = state.nodes[nodeId];
            const parentNode = state.nodes[parentId];

            let childToConnect = null;

            if (nodeToDelete.type === NODE_TYPES.ACTION || nodeToDelete.type === NODE_TYPES.START) {
                childToConnect = nodeToDelete.children.next;
            } else if (nodeToDelete.type === NODE_TYPES.BRANCH) {
                // Default to 'true' path to preserve flow
                childToConnect = nodeToDelete.children.true;
            }

            // 3. Update State
            // - Remove the deleted node
            // - Update parent to point to grandchild

            const newNodes = { ...state.nodes };
            delete newNodes[nodeId];

            // Need to update the parent in newNodes map
            newNodes[parentId] = {
                ...parentNode,
                children: {
                    ...parentNode.children,
                    [parentConnectionKey]: childToConnect
                }
            };

            return {
                ...state,
                nodes: newNodes
            };
        }

        case 'UPDATE_LABEL': {
            const { nodeId, newLabel } = action.payload;
            return {
                ...state,
                nodes: {
                    ...state.nodes,
                    [nodeId]: {
                        ...state.nodes[nodeId],
                        label: newLabel
                    }
                }
            };
        }

        default:
            return state;
    }
}
