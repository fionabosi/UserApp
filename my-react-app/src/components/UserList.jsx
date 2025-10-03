
import UserCard from "./UserCard";

function UserList({ users }) {
  if (!users || users.length === 0) {
    return <p>No users found.</p>;
  }

  const renderUsers = () => {
    return users.map((u) => {
      return <UserCard key={u.id} user={u} />;
    });
  };

  return <div>{renderUsers()}</div>;
}

export default UserList;

