import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

export type RawNode = {
  id: string;
  label: string;
  x: number; // absolute px from JSON
  y: number;
  value: number;
};

export type NetworkMapProps = {
  imageSrc: string;
  nodes: RawNode[];
};

const getColor = (value: number) => {
  if (value > 70) return "bg-green-500";
  if (value > 40) return "bg-yellow-500";
  return "bg-red-500";
};

export  function NetworkMap({ imageSrc, nodes }: NetworkMapProps) {
  const [selectedNode, setSelectedNode] = useState<RawNode | null>(null);
  const [imgSize, setImgSize] = useState<{ w: number; h: number } | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [containerSize, setContainerSize] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });

  useEffect(() => {
    const handleResize = () => {
      if (imgRef.current) {
        setContainerSize({
          w: imgRef.current.clientWidth,
          h: imgRef.current.clientHeight,
        });
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative w-full h-full bg-black">
      {/* Background Map */}
      <img
        ref={imgRef}
        src={imageSrc}
        alt="network-map"
        className="w-full h-full object-contain"
        onLoad={(e) => {
          const target = e.currentTarget;
          setImgSize({ w: target.naturalWidth, h: target.naturalHeight });
          setContainerSize({ w: target.clientWidth, h: target.clientHeight });
        }}
      />

      {/* Nodes Overlay */}
      {imgSize &&
        nodes.map((node) => {
          // Calculate scaling while keeping aspect ratio (object-contain)
          const scaleX = containerSize.w / imgSize.w;
          const scaleY = containerSize.h / imgSize.h;
          const scale = Math.min(scaleX, scaleY); //Shouldn't be that the scale would have two values so reference it differently ? 

          // Calculate offsets for letterboxing


          //After scaling, there may be extra black bars (top/bottom or left/right). 
          //These offsets shift your nodes into the right place so they line up with the centered image.

          const offsetX = (containerSize.w - imgSize.w * scale) / 2;
          const offsetY = (containerSize.h - imgSize.h * scale) / 2; 
          const xPos = node.x * scale + offsetX;
          const yPos = node.y * scale + offsetY;

          return (
            <div
              key={node.id}
              className={`absolute w-3 h-3 rounded-full border-2 border-white cursor-pointer ${getColor(
                node.value
              )}`}
              style={{
                left: xPos,
                top: yPos,
                transform: "translate(-50%, -50%)",
              }}
              title={node.label}
              onClick={() => setSelectedNode(node)}
            />
          );
        })}

      {/* Node Info Modal */}
      <Dialog open={!!selectedNode} onOpenChange={() => setSelectedNode(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedNode?.label}</DialogTitle>
          </DialogHeader>
          {selectedNode && (
            <div className="space-y-2">
              <p>
                <strong>ID:</strong> {selectedNode.id}
              </p>
              <p>
                <strong>Value:</strong> {selectedNode.value}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}


export default NetworkMap;