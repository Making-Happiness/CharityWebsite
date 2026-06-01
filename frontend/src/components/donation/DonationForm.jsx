import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { Input, Select } from "../ui/FormField";
import { DONATION_PRESETS, PAYMENT_METHODS } from "../../utils/constants";
import { donationSchema } from "../../utils/validators";
import { useDonation } from "../../hooks/useDonation";
import { classNames } from "../../utils/helpers";

export default function DonationForm({ onValuesChange }) {
  const { submitDonation, loading, result, error } = useDonation();
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(donationSchema),
    defaultValues: { amount: 50, currency: "PHP", provider: "gcash", anonymous: true, recurring: false, display_name: "" }
  });
  const values = watch();

  useEffect(() => {
    onValuesChange?.(values);
  }, [values.amount, values.currency, values.provider, values.recurring, onValuesChange]);

  const onSubmit = async (payload) => {
    await submitDonation(payload).catch(() => undefined);
  };

  return (
    <Card as="form" className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emeraldwarm-700">Step 1</p>
        <h2 className="mt-2 text-2xl font-bold text-navy-900">Choose your gift</h2>
        <p className="mt-2 text-sm leading-6 text-navy-500">Every amount supports practical care without exposing private resident details.</p>
      </div>

      <div>
        <span className="form-label">Preset amount</span>
        <p className="form-helper">Choose a currency below. These presets use the selected currency.</p>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DONATION_PRESETS.map((preset) => (
            <button key={preset} type="button" className={classNames("rounded-soft border px-4 py-3 font-semibold transition", Number(values.amount) === preset ? "border-emeraldwarm-600 bg-emeraldwarm-50 text-emeraldwarm-700" : "border-care-200 bg-white text-navy-700 hover:border-emeraldwarm-500")} onClick={() => setValue("amount", preset, { shouldValidate: true })}>
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input id="amount" label="Custom amount" type="number" min="1" step="1" error={errors.amount?.message} {...register("amount")} />
        <Select id="currency" label="Currency" error={errors.currency?.message} {...register("currency")}>
          <option value="PHP">PHP</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select id="provider" label="Payment method" error={errors.provider?.message} {...register("provider")}>
          {PAYMENT_METHODS.map((method) => <option key={method.value} value={method.value}>{method.label}</option>)}
        </Select>
        <Input id="email" label="Receipt email" type="email" helper="Used privately for receipts and donation tracking." error={errors.email?.message} {...register("email")} />
      </div>

      <Alert title={PAYMENT_METHODS.find((method) => method.value === values.provider)?.label || "Payment method"}>
        {PAYMENT_METHODS.find((method) => method.value === values.provider)?.detail}
        {values.provider !== "stripe" ? " Donation staff will verify the transfer before issuing the PDF receipt." : " Stripe is recommended for card payments and automated recurring donations."}
      </Alert>

      <Input id="display_name" label="Public display name, optional" helper="Leave blank or keep anonymous for public listings." error={errors.display_name?.message} {...register("display_name")} />

      <div className="grid gap-3 rounded-soft bg-care-50 p-4">
        <label className="flex items-start gap-3 text-sm text-navy-700">
          <input className="mt-1 h-4 w-4 rounded border-care-200 text-emeraldwarm-600" type="checkbox" {...register("anonymous")} />
          <span><strong className="text-navy-900">Keep my public listing anonymous.</strong><br />Private receipt records remain available to administrators.</span>
        </label>
        <label className="flex items-start gap-3 text-sm text-navy-700">
          <input className="mt-1 h-4 w-4 rounded border-care-200 text-emeraldwarm-600" type="checkbox" {...register("recurring")} />
          <span><strong className="text-navy-900">Make this monthly.</strong><br />Recurring gifts help the home plan steady care supplies. Automated monthly billing is available through Stripe/card; PH wallet and bank channels can be tracked manually by admin until verified recurring rails are added.</span>
        </label>
      </div>

      {error ? <Alert variant="error" title="Checkout could not start">{error}</Alert> : null}
      {result ? <Alert variant="success" title="Checkout request prepared">Your secure checkout session has been created. Follow the provider instructions to complete payment.</Alert> : null}

      <Button type="submit" size="lg" loading={loading} className="w-full sm:w-auto">
        Continue to secure checkout <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </Card>
  );
}
