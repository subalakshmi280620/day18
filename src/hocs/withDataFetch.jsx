import { useEffect, useState } from "react";

const withDataFetch = (url) => (WrappedComponent) => {
  return (props) => {
    const [data, setData] = useState([]);

    useEffect(() => {
      fetch(url)
        .then((res) => res.json())
        .then(setData);
    }, []);

    return <WrappedComponent data={data} {...props} />;
  };
};

export default withDataFetch;
