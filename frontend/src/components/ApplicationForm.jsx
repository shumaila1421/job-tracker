import { useForm } from "react-hook-form";
import Input from "./ui/Input";
import Button from "./ui/Button";
import LinkButton from "./ui/LinkButton";
import { STATUS_OPTIONS } from "../lib/constants";

export default function ApplicationForm({
  defaultValues = { status: "applied" },
  onSubmit,
  buttonText,
  cancelTo,
}) {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({ defaultValues });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 md:grid-cols-2 gap-x-4 items-start rounded-xl border border-[#D5E5D8] bg-white p-6"
    >
      <Input
        placeholder="Enter company name"
        type="text"
        label="Company Name"
        name="companyName"
        register={register}
        rules={{ required: "Company name is required" }}
        error={errors.companyName?.message}
      />
      <Input
        placeholder="Enter job title"
        type="text"
        label="Job Title"
        name="jobTitle"
        register={register}
        rules={{ required: "Job title is required" }}
        error={errors.jobTitle?.message}
      />
      <Input
        placeholder="Enter location"
        type="text"
        label="Location"
        name="location"
        register={register}
        rules={{ required: "Location is required" }}
        error={errors.location?.message}
      />
      <Input
        placeholder="https://..."
        type="text"
        label="Job URL"
        name="jobUrl"
        register={register}
      />

      <div className="flex flex-col gap-1.5 my-4">
        <label htmlFor="status" className="text-sm font-medium text-gray-800">
          Status
        </label>
        <select
          id="status"
          {...register("status")}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 capitalize focus:outline-none focus:ring-2 focus:ring-[#4a7c59]"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <Input
        placeholder="Enter notes"
        type="text"
        label="Notes"
        name="notes"
        register={register}
      />

      <div className="flex gap-3 md:col-span-2">
        <Button text={buttonText} type="submit" />
        {cancelTo && (
          <LinkButton to={cancelTo} text="Cancel" variant="outline" />
        )}
      </div>
    </form>
  );
}
