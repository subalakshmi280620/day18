const UserList = ({ data }) => (
  <ul>
    {data.map((u) => (
      <li key={u.id}>{u.name}</li>
    ))}
  </ul>
);

export default UserList;
