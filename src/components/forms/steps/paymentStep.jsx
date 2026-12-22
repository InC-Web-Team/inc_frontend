import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { submit_step4 } from "../../../app/features/form/formSlice";
import { useStepFourMutation } from "../../../app/services/formAPI";
import scrollToTop from "../../../utils/scrollToTop";
import { Field, FormHeading, actionsClass, formClass } from "../../ui/Field";
import FormButton from "../FormButton";
import { showErrors } from "../utils";

const isInvalid = (value) => !/^\d{12}$/.test(value);

const PaymentStep = ({ event, imagePath, amount, prevStep, nextStep }) => {
  const dispatch = useDispatch();
  const { step1, step3, step4 } = useSelector((state) => state.form);
  const [paymentId, setPaymentId] = useState(step4.payment_id);
  const [stepFour, { isLoading }] = useStepFourMutation();
  const exemption = step3.isInternational === "1" ? "international" : step1.techfiesta === "1" ? "TechFiesta" : step3.isPICT === "1" ? "PICT" : null;

  useEffect(() => {
    scrollToTop();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!exemption && isInvalid(paymentId)) {
      showErrors(e.currentTarget);
      toast.error("Please enter the 12-digit transaction ID.");
      return;
    }
    try {
      const data = { payment_id: paymentId };
      await stepFour({ ticket: window.localStorage.getItem("ticket") || "", data, event }).unwrap();
      window.localStorage.removeItem("ticket");
      window.localStorage.removeItem("event_name");
      dispatch(submit_step4(data));
      nextStep();
    } catch (error) {
      toast.error(error?.data?.message || error?.message || "Unable to submit your registration. Please try again.");
    }
  };

  return (
    <form className={formClass} onSubmit={handleSubmit} noValidate>
      {exemption ? (
        <FormHeading title="Payment">
          Registration is free for {exemption} participants. No payment is required. Please submit your registration to complete it.
        </FormHeading>
      ) : (
        <>
          <FormHeading title="Payment">Pay the registration fee with any UPI application, then enter the transaction ID below.</FormHeading>
          <div className="grid gap-x-12 gap-y-8 border-t border-line pt-8 md:grid-cols-[260px_1fr]">
            <div className="mx-auto w-full max-w-[260px] self-start rounded-lg bg-white p-4">
              <img src={imagePath} alt="QR code for the registration fee payment" className="w-full" />
            </div>
            <div>
              <p className="text-slate-300">Registration fee per team</p>
              <p className="mt-1 text-5xl font-semibold tracking-tight">{amount}</p>
              <ol className="mt-6 list-decimal space-y-2.5 pl-5 text-slate-300 marker:font-semibold marker:text-orange-100">
                <li>Scan the QR code and pay the exact amount.</li>
                <li>Copy the 12-digit transaction ID (UTR) from your payment receipt.</li>
                <li>Enter it here and submit your registration.</li>
              </ol>
              <Field
                label="Transaction ID (UTR)"
                id="payment_id"
                required
                className="mt-8"
                inputMode="numeric"
                autoComplete="off"
                value={paymentId}
                onChange={(e) => setPaymentId(e.target.value.replace(/\D/g, "").slice(0, 12))}
                validate={isInvalid}
                errorMessage="The transaction ID must contain exactly 12 digits."
                hint={`${paymentId.length} of 12 digits`}
              />
            </div>
          </div>
        </>
      )}

      <div className={actionsClass}>
        <FormButton isPrev onClick={() => prevStep()} />
        <FormButton loading={isLoading} text="Submit registration" />
      </div>
    </form>
  );
};

export default PaymentStep;
