

import { Link } from "react-router-dom";


function UserCard({ user }) {
  
  if (!user) return null;

  const fullName = user.name;  
  const companyName = user.company?.name;  

  return (
    <div className="border rounded-lg p-4 shadow mb-3 hover:shadow-md transition">
      <h2 className="font-semibold">{fullName}</h2>

      <p>{user.email || "No email provided"}</p>

      {companyName && (
        <p className="text-sm text-gray-600">{companyName}</p>
      )}

      
      <Link 
        to={`/user/${user.id}`} 
        className="text-blue-600 hover:underline"
      >
        View Details
      </Link>
    
    </div>
  );
}
export default UserCard;
