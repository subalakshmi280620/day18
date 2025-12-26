const withTheme = (WrappedComponent) => {
  return ({ theme, ...props }) => {
    const style = {
      background: theme === "dark" ? "#333" : "#eee",
      color: theme === "dark" ? "#fff" : "#000",
      padding: "10px",
    };

    return (
      <div style={style}>
        <WrappedComponent {...props} />
      </div>
    );
  };
};

export default withTheme;
