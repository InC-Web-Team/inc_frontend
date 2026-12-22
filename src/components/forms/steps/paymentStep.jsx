import { useEffect, useState } from "react";
import { Label } from "../../ui/label";
import { Input } from "../../ui/input";
import FormButton from "../FormButton";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { submit_step4 } from "../../../app/features/form/formSlice";
import { useStepFourMutation } from "../../../app/services/formAPI";
import scrollToTop from "../../../utils/scrollToTop";
import { useNavigate } from "react-router-dom";
import { IconCircleCheck } from "@tabler/icons-react";

const initialState = {
  payment_id: "",
}

const PaymentStep = ({ event, imagePath, amount, prevStep }) => {
  const step4 = useSelector(state => state.form.step4)
  const [formData, setFormData] = useState(step4);
  const dispatch = useDispatch();
  const [ stepFour, { isLoading } ] = useStepFourMutation();
  const [hasRegistered, setHasRegistered] = useState(false);
  const form = JSON.parse(window.sessionStorage.getItem('form'));
  const isPICT = form?.step3?.isPICT === "1";
  const isInternational = form?.step3?.isInternational === "1";
  const techfiesta = form?.step1?.techfiesta === "1";
  const isFree = isPICT || isInternational || techfiesta;
  const [ countdown, setCountdown ] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    scrollToTop();
  }, [])

  useEffect(() => {
    let timer;
    if (hasRegistered) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);

      if (countdown === 0) {
        clearInterval(timer);
        navigate("/");
      }
    }
    return () => clearInterval(timer);
  }, [countdown, hasRegistered]);

  const validate = () => {
    let count = 0;
    if (!formData.payment_id) {
      count++;
    } else if (formData.payment_id.length !== 12) {
      count++;
    }
    return count === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "payment_id" && value.length > 12) return;

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(hasRegistered){
      toast.info("Your registration has already been submitted.")
      return;
    }
    if(!isFree && !validate()){
      toast.error("Please enter the 12-digit transaction ID.")
      return;
    }
    try{
      const ticket = window.localStorage.getItem('ticket') || '';
      await stepFour({ ticket, data: formData, event }).unwrap()
      window.localStorage.removeItem('ticket');
      window.localStorage.removeItem('event_name');
      dispatch(submit_step4(formData))
      setFormData(initialState);
      setHasRegistered(() => true)
    }
    catch(error){
      toast.error(error?.data?.message || error?.message || 'Unable to submit your registration. Please try again.')
    }
  };

  return (
    <form
      className="w-full p-5 sm:p-10"
      onSubmit={handleSubmit}
    >
      {hasRegistered ? (
        <div role="status" className="flex flex-col items-start gap-4 py-6">
          <IconCircleCheck className="text-light-blue" size={56} aria-hidden="true" />
          <h2 className="text-3xl font-semibold tracking-tight">Thank you for registering</h2>
          <p className="max-w-[60ch] text-lg text-slate-300">
            Your details are now being verified. A confirmation will be sent to you by email once this is complete.
          </p>
          <p className="text-slate-400 tabular-nums">You will return to the home page in {countdown} seconds.</p>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-semibold tracking-tight">Payment</h2>

          {isFree ? (
            <p className="mt-4 max-w-[60ch] text-lg text-slate-300">
              Registration is free for {isInternational ? 'international' : techfiesta ? 'TechFiesta' : 'PICT'} participants.
              No payment is required. Please submit your registration to complete it.
            </p>
          ) : (
            <div className="mt-6 grid gap-10 md:grid-cols-[auto_1fr]">
              <div className="mx-auto w-full max-w-[280px] bg-white p-5">
                <img src={imagePath} alt="QR code for the registration fee payment" className="w-full" />
              </div>
              <div>
                <p className="text-slate-300">Registration fee per team</p>
                <p className="mt-1 text-4xl font-bold tracking-tight text-orange-100">{amount}</p>
                <ol className="mt-6 list-decimal space-y-2 pl-5 text-slate-300 marker:text-orange-100">
                  <li>Scan the QR code with any UPI application and pay the exact amount.</li>
                  <li>Copy the 12-digit transaction ID (UTR) from your payment receipt.</li>
                  <li>Enter it below and submit your registration.</li>
                </ol>
                <div className="mt-8">
                  <Label htmlFor="payment_id" required>Transaction ID (UTR)</Label>
                  <Input
                    type="text"
                    id="payment_id"
                    name="payment_id"
                    inputMode="numeric"
                    autoComplete="off"
                    value={formData.payment_id}
                    onChange={handleInputChange}
                    validate={(value) => value.length !== 12}
                    errorMessage="The transaction ID must contain exactly 12 digits."
                    placeholder="12-digit transaction ID"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="mt-10 flex justify-between gap-4">
            <FormButton isPrev onClick={() => prevStep()} />
            <FormButton loading={isLoading} text="Submit registration" />
          </div>
        </>
      )}
    </form>
  );
};

export default PaymentStep;
