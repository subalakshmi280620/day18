const withLoader = (WrappedComponent) => {
  return ({ isLoading, ...props }) => {
    if (isLoading) return <h2>Loading...</h2>;
    return <WrappedComponent {...props} />;
  };
};

export default withLoader;
