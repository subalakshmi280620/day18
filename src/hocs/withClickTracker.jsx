import { useState } from "react";

const withClickTracker = (WrappedComponent) => {
  return (props) => {
    const [count, setCount] = useState(0);

    return (
      <>
        <WrappedComponent {...props} onClick={() => setCount(count + 1)} />
        <p>Clicks: {count}</p>
      </>
    );
  };
};

export default withClickTracker;
