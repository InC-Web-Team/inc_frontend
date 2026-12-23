import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { submit_step1 } from "../../../app/features/form/formSlice";
import { useStepOneMutation } from "../../../app/services/formAPI";
import scrollToTop from "../../../utils/scrollToTop";
import { CheckTile, Field, FormHeading, FormSection, actionsClass, formClass } from "../../ui/Field";
import FormButton from "../FormButton";
import { impetus_domains, nova_domains } from "../constants";
import { formatPhoneNumber, showErrors, validate, validate_email, validate_phone, validate_wordCount } from "../utils";

const TYPES = [
  { value: "", label: "Select an option" },
  { value: "hardware", label: "Hardware" },
  { value: "software", label: "Software" },
];

const countWords = (text) => (text.trim() ? text.trim().split(/\s+/).length : 0);

const ProjectDetailsFormStep = ({ event, nextStep }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState(useSelector((state) => state.form.step1));
  const [phone, setPhone] = useState(formatPhoneNumber(formData.guide_phone).formatted);
  const [stepOne, { isLoading }] = useStepOneMutation();
  const needsGuide = event === "concepts";
  const words = countWords(formData.abstract);

  useEffect(() => {
    scrollToTop();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "guide_phone") {
      const { formatted, numbersOnly } = formatPhoneNumber(value);
      setPhone(formatted);
      setFormData({ ...formData, [name]: numbersOnly });
      return;
    }

    setFormData({ ...formData, [name]: type === "checkbox" ? (checked ? "1" : "0") : value });
  };

  const field = (name) => ({ id: name, value: formData[name], onChange: handleChange });
  const check = (name) => ({ id: name, name, checked: formData[name] === "1", onChange: handleChange });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = event === "nova" ? { ...formData, project_type: "software" } : formData;

    if (validate(event, data)) {
      showErrors(e.currentTarget);
      toast.error("Please complete the marked fields.");
      return;
    }

    try {
      const isSameEvent = window.localStorage.getItem("event_name") === event;
      const ticket = (isSameEvent && window.localStorage.getItem("ticket")) || "";
      const response = await stepOne({ event_name: event, ticket, data }).unwrap();
      window.localStorage.setItem("ticket", response.ticket);
      window.localStorage.setItem("event_name", event);
      dispatch(submit_step1(data));
      nextStep();
    } catch (error) {
      console.error(error);
      toast.error(error?.data?.message || error?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <form className={formClass} onSubmit={handleSubmit} noValidate>
      <FormHeading title="Project details">
        Tell us about your project. Fields marked <span className="text-orange-100">*</span> are required.
      </FormHeading>

      <FormSection title="Your project">
        <Field label="Project title" required className="sm:col-span-2" {...field("title")} />
        <Field label="Domain" required options={event === "nova" ? nova_domains : impetus_domains} {...field("domain")} />
        {event !== "nova" && <Field label="Type" required options={TYPES} {...field("project_type")} />}
        <Field
          label="Abstract"
          required
          as="textarea"
          className="sm:col-span-2"
          validate={() => validate_wordCount.bool(words, 50, 300)}
          errorMessage={validate_wordCount.message("", 50, 300)}
          hint={`${words} of 300 words. The minimum is 50.`}
          {...field("abstract")}
        />
      </FormSection>

      <FormSection title={needsGuide ? "Project guide" : "Project guide (optional)"}>
        <Field label="Guide name" required={needsGuide} {...field("guide_name")} />
        <Field label="Guide email" required={needsGuide} inputMode="email" validate={needsGuide && validate_email.bool} errorMessage={validate_email.message()} {...field("guide_email")} />
        <Field label="Guide phone" required={needsGuide} inputMode="tel" validate={needsGuide && validate_phone.bool} errorMessage={validate_phone.message()} {...field("guide_phone")} value={phone} />
        <Field label={needsGuide ? "Head of department email (optional)" : "Head of department email"} inputMode="email" {...field("hod_email")} />
      </FormSection>

      <FormSection title="Additional information">
        <CheckTile {...check("demo")}>We will present a live demonstration</CheckTile>
        <CheckTile {...check("techfiesta")}>Our team participated in TechFiesta</CheckTile>
        <CheckTile {...check("sponsored")}>The project is sponsored</CheckTile>
        {formData.sponsored === "1" && <CheckTile {...check("nda")}>The project is covered by a non-disclosure agreement</CheckTile>}
        {formData.demo === "0" && <Field label="Reason for not presenting a demonstration" required className="sm:col-span-2" {...field("reason_of_demo")} />}
        {formData.techfiesta === "1" && <Field label="TechFiesta team ID" required placeholder="For example, 014" {...field("team_id")} />}
        {formData.sponsored === "1" && <Field label="Sponsoring company" required {...field("company")} />}
      </FormSection>

      <div className={actionsClass}>
        <FormButton loading={isLoading} className="ml-auto" />
      </div>
    </form>
  );
};

export default ProjectDetailsFormStep;
