import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { submit_step3 } from "../../../app/features/form/formSlice";
import { useStepThreeMutation } from "../../../app/services/formAPI";
import scrollToTop from "../../../utils/scrollToTop";
import { Field, FormHeading, FormSection, actionsClass, formClass } from "../../ui/Field";
import { Label } from "../../ui/label";
import { RadioButton } from "../../ui/RadioButton";
import FormButton from "../FormButton";
import { localityOptions, modeOptions, yearOptions, yearOptionsNova, yesNoOptions } from "../constants";
import { showErrors, validateCollegeDetails } from "../utils";

const pictState = {
  isPICT: "1",
  college: "Pune Institute Of Computer Technology",
  country: "India",
  state: "Maharashtra",
  city: "Pune",
  district: "Pune",
  locality: "1",
  mode: "1",
  reason_of_mode: "",
  isInternational: "0",
  year: "",
  referral: "",
}

const initialState = {
  isPICT: "0",
  college: "",
  country: "",
  state: "",
  city: "",
  district: "",
  locality: "1",
  mode: "1",
  reason_of_mode: "",
  isInternational: "0",
  year: "",
  referral: "",
}

const REQUIRED = "Please select an option.";

const CollegeDetailsStep = ({ event, prevStep, nextStep }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState(useSelector((state) => state.form.step3));
  const [attempted, setAttempted] = useState(false);
  const [stepThree, { isLoading }] = useStepThreeMutation();
  const isPICT = formData.isPICT === "1";
  const isConcepts = event === "concepts";

  useEffect(() => {
    scrollToTop();
  }, []);

  const handleChange = ({ target: { name, value } }) => setFormData((prev) => ({ ...prev, [name]: value }));

  const handlePICT = ({ target: { value } }) => setFormData((prev) => {
    if (value === "1") return { ...prev, ...pictState, year: prev.year };
    // clear only the details that were filled in for PICT, not what the participant typed
    return prev.isPICT === "1" ? { ...initialState, isInternational: prev.isInternational, year: prev.year } : { ...prev, isPICT: "0" };
  });

  const field = (name) => ({ id: name, required: true, value: formData[name], onChange: handleChange });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAttempted(true);
    const data = isConcepts ? { ...formData, year: "BE" } : formData;
    if (validateCollegeDetails(event, data)) {
      showErrors(e.currentTarget);
      toast.error("Please complete the marked fields.");
      return;
    }
    try {
      const ticket = window.localStorage.getItem("ticket") || "";
      await stepThree({ event_name: event, ticket, data }).unwrap();
      dispatch(submit_step3(data));
      nextStep();
    } catch (error) {
      toast.error(error?.data?.message || error?.message || "Unable to save your college details. Please try again.");
    }
  };

  return (
    <form className={formClass} onSubmit={handleSubmit} noValidate>
      <FormHeading title="College details">
        Please give the details of the team leader&apos;s college. They are completed for you if you study at PICT.
      </FormHeading>

      <FormSection title="Team leader">
        <div>
          <Label htmlFor="isPICT" required>Are you from PICT?</Label>
          <RadioButton id="isPICT" name="isPICT" options={yesNoOptions} value={formData.isPICT} onChange={handlePICT} errorMessage={attempted && formData.isPICT === null && REQUIRED} />
        </div>
        <div>
          <Label htmlFor="isInternational" required>Are you an international student?</Label>
          <RadioButton id="isInternational" name="isInternational" options={yesNoOptions} value={formData.isInternational} onChange={handleChange} disabled={isPICT} errorMessage={attempted && formData.isInternational === null && REQUIRED} />
        </div>
        <Field
          label="Year of study"
          options={isConcepts ? [{ value: "BE", label: "Final year" }] : event === "impetus" ? yearOptions : yearOptionsNova}
          {...field("year")}
          value={isConcepts ? "BE" : formData.year}
        />
        <Field label="Mode of study" options={modeOptions} {...field("mode")} />
        {formData.mode === "0" && <Field label="Reason for online mode" className="sm:col-span-2" {...field("reason_of_mode")} />}
      </FormSection>

      <FormSection title="College">
        <Field label="College name" className="sm:col-span-2" disabled={isPICT} {...field("college")} />
        <Field label="City" disabled={isPICT} {...field("city")} />
        <Field label="District" disabled={isPICT} {...field("district")} />
        <Field label="State" disabled={isPICT} {...field("state")} />
        <Field label="Country" disabled={isPICT} {...field("country")} />
        <Field label="Locality" options={localityOptions} disabled={isPICT} {...field("locality")} />
      </FormSection>

      <div className={actionsClass}>
        <FormButton isPrev onClick={() => prevStep()} />
        <FormButton loading={isLoading} />
      </div>
    </form>
  );
};

export default CollegeDetailsStep;
