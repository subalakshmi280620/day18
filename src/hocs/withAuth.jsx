const withAuth = (WrappedComponent) => {
  return ({ isAuthenticated, ...props }) => {
    if (!isAuthenticated) return <h2>Access Denied</h2>;
    return <WrappedComponent {...props} />;
  };
};

export default withAuth;
