import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { IconCircleCheck, IconCurrencyRupee, IconUsers, IconWorld } from "@tabler/icons-react";

import FormShell from "./forms/FormShell";
import ProjectDetailsFormStep from "./forms/steps/projectDetails";
import AddMemberStep from "./forms/steps/addMembersStep";
import CollegeDetailsStep from "./forms/steps/collegeDetailStep";
import PaymentStep from "./forms/steps/paymentStep";
import StepProgressBar from "./forms/stepProgress";
import { FactLabel } from "./ui/FactLabel";
import { resetForm } from "../app/features/form/formSlice";
import { eventsData } from "../constants";
import { qr } from "../assets";
import scrollToTop from "../utils/scrollToTop";

const STEPS = ["Project details", "Team members", "College details", "Payment"];

const Register = () => {
  const { event } = useParams();
  const dispatch = useDispatch();
  // Pradnya has no project, so it begins with the team
  const firstStep = event === "pradnya" ? 1 : 0;
  const [step, setStep] = useState(firstStep);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // answers are kept only for the event they were given for
    if (window.localStorage.getItem("event_name") !== event) dispatch(resetForm());
    setReady(true);
  }, []);

  const eventData = eventsData[event];

  if (!eventData) {
    return (
      <Notice title="Event not found">
        Registration is available for Impetus, Concepts and Pradnya.
      </Notice>
    );
  }

  const { isRegistrationOpen = true, fees, min_team_size, max_team_size } = eventData.registrations;

  if (!isRegistrationOpen) {
    return (
      <Notice title="Registration closed">
        Registration for {eventData.name} is currently closed.
      </Notice>
    );
  }

  const stepProps = {
    event,
    nextStep: () => setStep((prev) => prev + 1),
    prevStep: () => setStep((prev) => prev - 1),
  };

  return (
    <FormShell
      event={event}
      eventData={eventData}
      type="Team registration"
      aside={
        <>
          <StepProgressBar steps={STEPS.slice(firstStep).map((label, index) => ({ id: index + 1, label }))} currentStep={step - firstStep} />
          <dl className="mt-7 space-y-4 border-t border-line pt-6 max-lg:hidden">
            <Fact Icon={IconUsers} label="Team size">{min_team_size} to {max_team_size} members</Fact>
            <Fact Icon={IconCurrencyRupee} label="National fee">{fees.national} per team</Fact>
            <Fact Icon={IconWorld} label="International fee">Free</Fact>
          </dl>
        </>
      }
    >
      {/* the key replays the entrance at every step */}
      <div key={step} className="animate-step">
        {ready && step === 0 && <ProjectDetailsFormStep {...stepProps} />}
        {ready && step === 1 && <AddMemberStep {...stepProps} isPradnya={event === "pradnya"} />}
        {ready && step === 2 && <CollegeDetailsStep {...stepProps} />}
        {ready && step === 3 && <PaymentStep {...stepProps} amount={fees.national} imagePath={qr} />}
        {step === 4 && <Registered eventName={eventData.name} />}
      </div>
    </FormShell>
  );
};

export default Register;

const Fact = ({ Icon, label, children }) => (
  <div>
    <FactLabel Icon={Icon}>{label}</FactLabel>
    <dd className="mt-1 font-medium">{children}</dd>
  </div>
);

const Registered = ({ eventName }) => {
  useEffect(() => { scrollToTop(); }, []);

  return (
    <div role="status" className="p-6 py-12 sm:p-10 lg:py-20">
      <IconCircleCheck className="animate-pop text-orange-100" size={64} stroke={1.5} aria-hidden="true" />
      <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Thank you for registering</h2>
      <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-slate-300">
        Your {eventName} registration has been received. The organisers will verify your details, and a
        confirmation will be sent to you by email once this is complete.
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <Link to="/" className="btn btn-primary">Return to the home page</Link>
        <Link to="/register" className="btn btn-outline">Register another team</Link>
      </div>
    </div>
  );
};

const Notice = ({ title, children }) => (
  <section className="mx-auto flex min-h-[75vh] w-full max-w-7xl flex-col items-start justify-center px-4 pt-28 sm:px-8">
    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
    <p className="mt-4 text-lg text-slate-300">{children}</p>
    <Link to="/register" className="btn btn-primary mt-8">View all events</Link>
  </section>
);
