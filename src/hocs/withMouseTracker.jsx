import { useState } from "react";

const withMouseTracker = (WrappedComponent) => {
  return (props) => {
    const [pos, setPos] = useState({ x: 0, y: 0 });

    return (
      <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
        <WrappedComponent mouse={pos} {...props} />
      </div>
    );
  };
};

export default withMouseTracker;
