import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      {users.map((user, index) => (
        <div key={index}>
          <h1>
            {user.id} {user.name}
          </h1>
        </div>
      ))}
    </div>
  );
}

export default Users;
