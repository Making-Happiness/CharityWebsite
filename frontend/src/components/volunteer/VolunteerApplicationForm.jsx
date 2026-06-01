import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { Input, TextArea } from "../ui/FormField";
import { authApi } from "../../api/authApi";
import { volunteerSchema } from "../../utils/validators";
import { useVolunteer } from "../../hooks/useVolunteer";

export default function VolunteerApplicationForm() {
  const { apply, loading, result, error } = useVolunteer();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ resolver: zodResolver(volunteerSchema), defaultValues: { create_account: false } });
  const createAccount = watch("create_account");

  const onSubmit = async (payload) => {
    await apply(payload).catch(() => undefined);
    if (payload.create_account && payload.password) {
      await authApi.registerVolunteer({ email: payload.email, password: payload.password }).catch(() => undefined);
    }
  };

  return (
    <Card as="form" className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emeraldwarm-700">Application</p>
        <h2 className="mt-2 text-2xl font-bold">Tell us how you can help</h2>
        <p className="mt-2 text-sm leading-6 text-navy-500">Share only practical availability and skills. Do not include private resident information.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="first_name" label="First name" error={errors.first_name?.message} {...register("first_name")} />
        <Input id="volunteer_email" label="Email" type="email" error={errors.email?.message} {...register("email")} />
      </div>
      <TextArea id="skills" label="Skills and interests" helper="Examples: meal prep, administration, transport coordination, fundraising support." error={errors.skills?.message} {...register("skills")} />
      <TextArea id="availability" label="General availability" helper="Mention days or times that usually work. Exact scheduling happens later." error={errors.availability?.message} {...register("availability")} />
      <div className="rounded-soft bg-care-50 p-4">
        <label className="flex items-start gap-3 text-sm text-navy-700">
          <input className="mt-1 h-4 w-4 rounded border-care-200 text-emeraldwarm-600" type="checkbox" {...register("create_account")} />
          <span><strong className="text-navy-900">Create an optional volunteer account.</strong><br />Use this later for application tracking and donation history. Donors can still give without an account.</span>
        </label>
        {createAccount ? <Input id="volunteer_password" className="mt-3" label="Volunteer account password" type="password" error={errors.password?.message} {...register("password")} /> : null}
      </div>
      {error ? <Alert variant="error" title="Application not submitted">{error}</Alert> : null}
      {result ? <Alert variant="success" title="Application received">Your application is now in the Pending review queue. If you chose to create an account, it was submitted with the same email.</Alert> : null}
      <Button type="submit" loading={loading}>Submit application</Button>
    </Card>
  );
}
