import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/Ecomerce-store";
import { useState } from "react";

const SignUp = () => {
  const { register, handleSubmit, reset, watch } = useForm();
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const password = watch("password");

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);

    try {
      await signUp(data);
      reset();
      alert("Account Created Successfully");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2E3BB] px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 border border-[#427A43]/30">
        <h1 className="text-4xl font-extrabold text-center text-[#005F02] mb-3">
          Create Account
        </h1>

        <p className="text-center text-[#427A43] mb-8">
          Manage your shopping experience easily
        </p>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm text-[#005F02] mb-2 font-medium">
              Full Name
            </label>
            <input
              placeholder="Enter your name"
              type="text"
              {...register("name", { required: true })}
              className="w-full px-5 py-3 rounded-xl border border-[#427A43]/40 focus:outline-none focus:ring-2 focus:ring-[#005F02] focus:border-[#005F02]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#005F02] mb-2 font-medium">
              Email
            </label>
            <input
              placeholder="Enter your email"
              type="email"
              {...register("email", { required: true })}
              className="w-full px-5 py-3 rounded-xl border border-[#427A43]/40 focus:outline-none focus:ring-2 focus:ring-[#005F02] focus:border-[#005F02]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#005F02] mb-2 font-medium">
              Password
            </label>
            <input
              placeholder="Create password"
              type="password"
              {...register("password", { required: true })}
              className="w-full px-5 py-3 rounded-xl border border-[#427A43]/40 focus:outline-none focus:ring-2 focus:ring-[#005F02] focus:border-[#005F02]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#005F02] mb-2 font-medium">
              Confirm Password
            </label>
            <input
              placeholder="Confirm password"
              type="password"
              {...register("confirmPassword", {
                validate: (v) => v === password || "Passwords do not match",
              })}
              className="w-full px-5 py-3 rounded-xl border border-[#427A43]/40 focus:outline-none focus:ring-2 focus:ring-[#005F02] focus:border-[#005F02]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-bold text-white text-lg transition ${
              loading
                ? "bg-[#427A43] opacity-60 cursor-not-allowed"
                : "bg-[#005F02] hover:bg-[#427A43] hover:shadow-lg"
            }`}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-[#005F02] mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#427A43] hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
