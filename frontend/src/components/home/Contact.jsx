import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserStore } from "../../context/UserContext";

export default function Contact() {
  const { user } = useContext(UserStore);

  if (user) return null;

  return (
    <section className="bg-[#4a7c59] px-6 py-14 text-center text-white">
      <h2 className="text-2xl font-semibold">Ready to get organised?</h2>
      <p className="mt-2 text-white/80">
        Create a free account and add your first application today.
      </p>
      <Link
        to="/register"
        className="mt-6 inline-block rounded-md bg-white px-6 py-2.5 font-semibold text-[#4a7c59] hover:bg-[#EAF1EA]"
      >
        Create an account
      </Link>
    </section>
  );
}
