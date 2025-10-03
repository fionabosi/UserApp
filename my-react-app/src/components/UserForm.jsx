
import { useState } from "react";

function UserForm({ onAdd }) {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!userName || !userEmail) {
      alert("Name and Email are required");
      return;
    }

    const user = {
      id: Date.now(),
      name: userName,
      email: userEmail,
      company: {
        name: "Local User"
      }
    };

    onAdd(user);
    setUserName("");
    setUserEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 flex-1"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 flex-1"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add User
      </button>
    </form>
  );
}

export default UserForm;
