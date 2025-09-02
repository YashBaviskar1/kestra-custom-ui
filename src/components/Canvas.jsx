// Canvas.jsx
import React, { useRef } from 'react';
import Draggable from 'react-draggable';
import WorkBlock from './WorkBlock';

const Canvas = ({ blocks }) => {
  // store refs in a dictionary-like object
  const nodeRefs = useRef({});

  return (
    <div className="flex-1 relative bg-gray-100">
      {blocks.map((block, index) => {
        // create a ref if not exist for this block
        if (!nodeRefs.current[block.id]) {
          nodeRefs.current[block.id] = React.createRef();
        }

        return (
          <Draggable
            key={block.id}
            nodeRef={nodeRefs.current[block.id]}
            defaultPosition={{ x: 100 + index * 50, y: 100 }}
          >
            <div ref={nodeRefs.current[block.id]} className="absolute">
              <WorkBlock data={block} />
            </div>
          </Draggable>
        );
      })}
    </div>
  );
};

export default Canvas;
