import type { GraphNode } from "./types/GraphNode"; 


const baseNodes: GraphNode[] = [
  { id: '1', label: "N13", x: 1291, y: 293, value: 0 },
  { id: '2', label: "N12", x: 1135, y: 371, value: 0 },
  { id: '3', label: "N14", x: 1404, y: 371, value: 0 },
  { id: '4', label: "PumpHouse-2", x: 790, y: 485, value: 0 },
  { id: '5', label: "N11", x: 979, y: 449, value: 0 },
  { id: '6', label: "N15", x: 1560, y: 449, value: 0 },
  { id: '7', label: "N2", x: 521, y: 682, value: 0 },
  { id: '8', label: "PumpHouse-1", x: 172, y: 800, value: 100 },
  { id: '9', label: "N1", x: 344, y: 760, value: 0 },
  { id: '10', label: "N3", x: 635, y: 760, value: 0 },
  { id: '11', label: "N4", x: 789, y: 801, value: 0 },
  { id: '12', label: "N10", x: 1758, y: 838, value: 0 },
  { id: '13', label: "N5", x: 947, y: 916, value: 100 },
  { id: '14', label: "N9", x: 1612, y: 916, value: 0 },
  { id: '15', label: "N6", x: 1104, y: 994, value: 0 },
  { id: '16', label: "N8", x: 1456, y: 999, value: 0 },
  { id: '17', label: "N24", x: 3158, y: 994, value: 0 },
  { id: '18', label: "N7", x: 1258, y: 1071, value: 0 },
  { id: '19', label: "N23", x: 3003, y: 1071, value: 0 },
  { id: '20', label: "PumpHouse-3", x: 1740, y: 1190, value: 0 },
  { id: '21', label: "N22", x: 2847, y: 1149, value: 0 },
  { id: '22', label: "N21", x: 2691, y: 1227, value: 0 },
  { id: '23', label: "N16", x: 1872, y: 1305, value: 0 },
  { id: '24', label: "N20", x: 2535, y: 1305, value: 0 },
  { id: '25', label: "N17", x: 2027, y: 1383, value: 0 },
  { id: '26', label: "N19", x: 2381, y: 1383, value: 0 },
  { id: '27', label: "N18", x: 2183, y: 1461, value: 0 }
];

// utility function to shift x and y
function shiftNodes(nodes: GraphNode[], dx: number, dy: number ,dx1 :  number , dy1 : number): GraphNode[] {
  // Special list of node labels
  const specialLabels = ["N14", "N15", "N7", "N6", "N5", "N3", "N16", "N17", "N18"];
  const specialLabels2 = ["N4" , "PumpHouse-1", "PumpHouse-2" ,  "PumpHouse-3"]
  return nodes.map(node => {
    if (specialLabels.includes(node.label)) {
      // Do something different for these special nodes
      return {
        ...node,
        x: node.x + dx1,   // or keep as-is
        y: node.y + dy1, // example: shift more in Y
      };
    }

    if(specialLabels2.includes(node.label)){ 
      return{ 
        ...node
      }
    }

    // Default shift
    return {
      ...node,
      x: node.x + dx,
      y: node.y + dy,
    };
  });
}


// example usage: move all nodes up by 14px
const nodes = shiftNodes(baseNodes, -25, -45 ,5, -40 );

export default nodes;
