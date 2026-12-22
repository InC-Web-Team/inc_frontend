import { useEffect, useState } from "react";
import FormsBanner from "./forms/formBanner";
import ProjectDetailsFormStep from "./forms/steps/projectDetails";
import AddMemberStep from "./forms/steps/addMembersStep";
import CollegeDetailsStep from "./forms/steps/collegeDetailStep";
import PaymentStep from "./forms/steps/paymentStep";
import StepProgressBar from "./forms/stepProgress";
import { Link, useParams } from "react-router-dom";
import { eventsData } from "../constants";
import { qr } from "../assets";

const osteps = [
  { id: 1, label: "Project details" },
  { id: 2, label: "Team members" },
  { id: 3, label: "College details" },
  { id: 4, label: "Payment" },
];  

const pSteps = [
  { id: 1, label: "Team members" },
  { id: 2, label: "College details" },
  { id: 3, label: "Payment" },
];

const Register = () => {
  const { event } = useParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState(osteps);

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  // Run effect before any early returns
  useEffect(() => {
    if (event === "pradnya") {
      setCurrentStep(1);
      setSteps(pSteps);
    }
  }, [event]);

  // Get event data safely
  const eventData = eventsData[event];

  if (!eventData) {
    return (
      <Notice title="Event not found">
        Registration is available for Impetus, Concepts and Pradnya.
      </Notice>
    );
  }

  const isRegistrationOpen = eventData.registrations?.isRegistrationOpen ?? true;

  if (!isRegistrationOpen) {
    return (
      <Notice title="Registration closed">
        Registration for {eventData.name} is currently closed.
      </Notice>
    );
  }

  return (
    <>
      <div className="mx-auto w-full max-w-7xl px-4 pt-28 sm:px-8">
        <FormsBanner
          logo={eventData.logo}
          eventName={eventData.name}
          eventDescription={eventData.short_desc}
          fees={eventData.registrations.fees.national}
          min_team_size={eventData.registrations.min_team_size}
          max_team_size={eventData.registrations.max_team_size}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-10 sm:px-8 sm:pt-12">
        <StepProgressBar
          steps={steps}
          currentStep={event === "pradnya" ? currentStep - 1 : currentStep}
        />

        <div className="mt-10">

          {/* Step 0 */}
          {currentStep === 0 && (
            <GradientWrapper>
              <ProjectDetailsFormStep
                event={event}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            </GradientWrapper>
          )}

          {/* Step 1 */}
          {currentStep === 1 && (
            <GradientWrapper>
              <AddMemberStep
                event={event}
                minMembers={event === "pradnya" ? 1 : 2}
                maxMembers={event === "pradnya" ? 2 : 5}
                nextStep={nextStep}
                prevStep={prevStep}
                isPradnya={event === "pradnya"}
              />
            </GradientWrapper>
          )}

          {/* Step 2 */}
          {currentStep === 2 && (
            <GradientWrapper>
              <CollegeDetailsStep
                event={event}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            </GradientWrapper>
          )}

          {/* Step 3 */}
          {currentStep === 3 && (
            <GradientWrapper>
              <PaymentStep
                event={event}
                amount={eventData.registrations.fees.national}
                imagePath={qr}
                prevStep={prevStep}
              />
            </GradientWrapper>
          )}
        </div>
      </div>
    </>
  );
};

export default Register;

const GradientWrapper = ({ children }) => <div className="panel">{children}</div>;

const Notice = ({ title, children }) => (
  <section className="mx-auto flex min-h-[75vh] w-full max-w-7xl flex-col items-start justify-center px-4 pt-28 sm:px-8">
    <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
    <p className="mt-4 text-lg text-slate-300">{children}</p>
    <Link to="/register" className="btn btn-primary mt-8">View all events</Link>
  </section>
);
