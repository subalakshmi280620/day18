const withConditional = (WrappedComponent) => {
  return ({ show, ...props }) => {
    return show ? <WrappedComponent {...props} /> : <h3>Hidden</h3>;
  };
};

export default withConditional;
