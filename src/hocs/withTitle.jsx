import { useEffect } from "react";

const withTitle = (title) => (WrappedComponent) => {
  return (props) => {
    useEffect(() => {
      document.title = title;
    }, []);

    return <WrappedComponent {...props} />;
  };
};

export default withTitle;
