import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserStore } from "../../context/UserContext";

export default function Hero() {
  const { user } = useContext(UserStore);

  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h2 className="text-4xl font-bold leading-tight">
        Keep track of every job you apply for.
      </h2>
      <p className="mt-4 text-gray-600">
        Save the company, the role and the date. See which applications are
        waiting for a reply, all in one simple dashboard.
      </p>

      {!user && (
        <Link
          to="/register"
          className="mt-8 inline-block rounded-md bg-[#4a7c59] px-6 py-2.5 font-semibold text-white hover:bg-[#3f6b4d]"
        >
          Get Started
        </Link>
      )}
    </section>
  );
}
