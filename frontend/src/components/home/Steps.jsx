export default function Steps() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 pb-20"
    >
      <h2 className="mb-8 text-center text-2xl font-semibold">How it works</h2>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="text-center">
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#4a7c59] font-semibold text-white">
            1
          </span>
          <h3 className="mt-4 font-semibold">Create an account</h3>
          <p className="mt-1 text-sm text-gray-600">
            Sign up in a few seconds.
          </p>
        </div>
        <div className="text-center">
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#4a7c59] font-semibold text-white">
            2
          </span>
          <h3 className="mt-4 font-semibold">Add your applications</h3>
          <p className="mt-1 text-sm text-gray-600">
            Save the company, role and date.
          </p>
        </div>
        <div className="text-center">
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#4a7c59] font-semibold text-white">
            3
          </span>
          <h3 className="mt-4 font-semibold">Track your progress</h3>
          <p className="mt-1 text-sm text-gray-600">
            Update the status as you hear back.
          </p>
        </div>
      </div>
    </section>
  );
}
