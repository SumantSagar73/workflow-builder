export const generateId = () => {
    return 'node_' + Math.random().toString(36).substr(2, 9);
};
