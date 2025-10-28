import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

const useFlowStore = create((set, get) => ({
  // Initial data with one start node
  nodes: [
    {
      id: "node-1",
      type: "start",
      label: "Mulai Proses",
      position: { x: 50, y: 100 },
      data: {
        expected_type: "META",
        expected_id: null,
        job_valid_type: "META",
        job_valid_request: ""
      },
      invalid_data: {
        job_invalid_type: "META",
        job_invalid_request: ""
      },
      children: []
    }
  ],
  
  selectedNode: null,
  
  // Actions
  addNode: (parentId, nodeData = {}) => {
    const newNode = {
      id: uuidv4(),
      type: nodeData.type || "default",
      label: nodeData.label || "Node Baru",
      position: { 
        x: nodeData.position?.x || Math.random() * 400 + 100, 
        y: nodeData.position?.y || Math.random() * 300 + 100 
      },
      data: {
        expected_type: "META",
        expected_id: null,
        job_valid_type: "META",
        job_valid_request: "",
        ...nodeData.data
      },
      invalid_data: {
        job_invalid_type: "META",
        job_invalid_request: "",
        ...nodeData.invalid_data
      },
      children: []
    };

    set((state) => {
      const updateNodeChildren = (nodes) => {
        return nodes.map(node => {
          if (node.id === parentId) {
            return {
              ...node,
              children: [...node.children, newNode]
            };
          }
          return {
            ...node,
            children: updateNodeChildren(node.children)
          };
        });
      };

      return {
        nodes: updateNodeChildren(state.nodes)
      };
    });

    return newNode;
  },

  updateNode: (nodeId, updates) => {
    set((state) => {
      const updateNodeRecursive = (nodes) => {
        return nodes.map(node => {
          if (node.id === nodeId) {
            return { ...node, ...updates };
          }
          return {
            ...node,
            children: updateNodeRecursive(node.children)
          };
        });
      };

      return {
        nodes: updateNodeRecursive(state.nodes)
      };
    });
  },

  deleteNode: (nodeId) => {
    set((state) => {
      const deleteNodeRecursive = (nodes) => {
        return nodes.filter(node => node.id !== nodeId).map(node => ({
          ...node,
          children: deleteNodeRecursive(node.children)
        }));
      };

      return {
        nodes: deleteNodeRecursive(state.nodes),
        selectedNode: state.selectedNode?.id === nodeId ? null : state.selectedNode
      };
    });
  },

  setSelectedNode: (node) => {
    set({ selectedNode: node });
  },

  clearSelection: () => {
    set({ selectedNode: null });
  },

  // Export and Import
  exportToJSON: () => {
    const { nodes } = get();
    return JSON.stringify(nodes, null, 2);
  },

  importFromJSON: (jsonString) => {
    try {
      const nodes = JSON.parse(jsonString);
      set({ nodes });
      return true;
    } catch (error) {
      console.error('Failed to import JSON:', error);
      return false;
    }
  },

  // LocalStorage
  saveToLocalStorage: () => {
    const { nodes } = get();
    localStorage.setItem('whatsapp-flow-builder', JSON.stringify(nodes));
  },

  loadFromLocalStorage: () => {
    try {
      const saved = localStorage.getItem('whatsapp-flow-builder');
      if (saved) {
        const nodes = JSON.parse(saved);
        set({ nodes });
        return true;
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
    }
    return false;
  },

  // Helper functions
  findNodeById: (nodeId) => {
    const { nodes } = get();
    const findRecursive = (nodeList) => {
      for (const node of nodeList) {
        if (node.id === nodeId) return node;
        const found = findRecursive(node.children);
        if (found) return found;
      }
      return null;
    };
    return findRecursive(nodes);
  },

  getAllNodes: () => {
    const { nodes } = get();
    const getAllRecursive = (nodeList) => {
      let allNodes = [];
      for (const node of nodeList) {
        allNodes.push(node);
        allNodes = allNodes.concat(getAllRecursive(node.children));
      }
      return allNodes;
    };
    return getAllRecursive(nodes);
  }
}));

export default useFlowStore;