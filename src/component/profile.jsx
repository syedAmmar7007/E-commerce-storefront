import { useAuth } from "../store/Ecomerce-store";
import MyOrders from "./my-order";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user)
    return (
      <p className="p-6 text-center text-gray-600 font-medium">
        Please login first
      </p>
    );

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#F2E3BB]/20 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col sm:flex-row justify-between items-center">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-3xl font-bold text-[#005F02] mb-2">
              My Profile
            </h1>
            <p>
              <span className="font-semibold">Email:</span> {user.email}
            </p>
            <p>
              <span className="font-semibold">User ID:</span> {user.uid}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="px-6 py-2 rounded-full bg-[#005F02] text-white font-semibold hover:bg-[#427A43] transition"
          >
            Logout
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <MyOrders />
        </div>
      </div>
    </div>
  );
};

export default Profile;
