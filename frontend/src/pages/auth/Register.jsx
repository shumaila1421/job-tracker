import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import AuthLayout from "../../layouts/AuthLayout";
import { userRegister } from "../../services/user.service";
import { useState } from "react";

export default function Register() {
  const { handleSubmit, register } = useForm();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleData(data) {
    try {
      await userRegister(data);
      toast.success("Account created, please login");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start tracking your job applications."
    >
      <form onSubmit={handleSubmit(handleData)}>
        <Input
          placeholder="Enter your name"
          type="text"
          label="Name"
          register={register}
          name="name"
        />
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

        <Button text="Create account" type="submit" />

        <p className="mt-5 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-[#4a7c59] hover:underline"
          >
            Log in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
