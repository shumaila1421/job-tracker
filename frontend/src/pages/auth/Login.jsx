import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { useForm } from "react-hook-form";
import { userLogin } from "../../services/user.service";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import { useContext, useState } from "react";
import { UserStore } from "../../context/UserContext";
import toast from "react-hot-toast";

export default function Login() {
  const { handleSubmit, register } = useForm();
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserStore);
  const [error, setError] = useState("");

  async function handleData(data) {
    try {
      const res = await userLogin(data);
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      setUser(res.user);
      toast.success("Welcome back!");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to see your job applications."
    >
      <form onSubmit={handleSubmit(handleData)}>
        <Input
          placeholder="you@example.com"
          type="email"
          label="Email"
          register={register}
          name="email"
        />
        <Input
          placeholder="Enter your password"
          type="password"
          label="Password"
          register={register}
          name="password"
        />

        {error && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <Button text="Log in" type="submit" />

        <p className="mt-5 text-center text-sm text-gray-600">
          New here?{" "}
          <Link
            to="/register"
            className="font-medium text-[#4a7c59] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
