import { useEffect, useState } from "react";
import { CheckTile, Field, FormHeading, FormSection, actionsClass, formClass } from "../ui/Field";
import { FieldError } from "../ui/FieldError";
import { Label } from "../ui/label";
import FormButton from "./FormButton";

import FormShell from "./FormShell";

import { showErrors, validate_email, validate_phone, validateJudgeForm } from "./utils";
import { impetus_domains, getJudgingSlots, yesNoOptions } from "./constants";
import { toast } from "react-toastify";

import scrollToTop from "../../utils/scrollToTop";
import { formatPhoneNumber } from "./utils";
import { RadioButton } from "../ui/RadioButton";
import { useProcessJudgeRegisterMutation } from "../../app/services/judgeAPI";
import { IconCircleCheck } from "@tabler/icons-react";
import { useParams, useSearchParams } from "react-router-dom";
import { eventsData } from "../../constants";

const initialState = {
  'events': 'impetus',
  'name': '',
  'email': '',
  'phone': '',
  'company': '',
  'commercial_address': 'N/A',
  'residential_address': '',
  'exp': '3',
  'domains': [],
  'slots': [],
  'min_projects': '5',
  'isPICT': null,
  'referral': ''
}

const JudgeRegister = () => {

  const [ formData, setFormData ] = useState(initialState)
  const [searchParams] = useSearchParams();
  const { event_name } = useParams();
  const [phone, setPhone] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [ processJudgeRegister, { isLoading, isSuccess } ] = useProcessJudgeRegisterMutation();

  useEffect(() => {
    scrollToTop()
    if(!searchParams.get('URLAccessCode')){
      toast.info('This link is incomplete. Please use the full link from your invitation.');
    }
    setFormData({
      ...formData,
      events: event_name,
    });
  }, [])
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    if(name === "phone"){
      const {formatted, numbersOnly} = formatPhoneNumber(value);
      setPhone(formatted)
      setFormData({
        ...formData,
        [name]: numbersOnly,
      });
      return;
    }
    setFormData({
      ...formData,
      [name] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAttempted(true);
    if(validateJudgeForm(formData)){
      showErrors(e.currentTarget);
      toast.error('Please complete the marked fields.');
      return;
    }
    else if(formData.domains.length < 2){
      toast.info('Please select at least two domains.');
      return;
    }
    else if(Number(formData.min_projects) < 5){
      toast.info('Please choose a minimum of five projects.')
      return;
    }
    try{
      const tempData = { ...formData, accessCode: searchParams.get('URLAccessCode') };
      const data = await processJudgeRegister(tempData).unwrap();
      if(data?.success){
        scrollToTop();
        toast.success('Your registration has been received.');
      }
      else toast.info('Unable to complete your registration. Please try again.');
    }
    catch(error){
      console.error(error);
      toast.error(error?.data?.message || error?.message || 'Something went wrong. Please try again.');
    }
  };

  const field = (name) => ({ id: name, value: formData[name], onChange: handleChange });

  return (
    <FormShell
      event={event_name}
      eventData={eventsData[event_name]}
      type="Judge registration"
      aside={<p className="leading-relaxed text-slate-300">Thank you for agreeing to judge at InC 2027. Your sign-in details will be sent to you by email after you register.</p>}
    >
      {isSuccess ? (
        <div role="status" className="p-6 py-12 sm:p-10 lg:py-20">
          <IconCircleCheck className="text-orange-100" size={64} stroke={1.5} aria-hidden="true" />
          <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Thank you for registering</h2>
          <p className="mt-5 text-lg text-slate-300">Your sign-in details will be sent to you by email.</p>
        </div>
      ) : (
        <form className={formClass} onSubmit={handleSubmit} noValidate>
          <FormHeading title="Your details">
            Fields marked <span className="text-orange-100">*</span> are required.
          </FormHeading>

          <FormSection title="About you">
            <Field label="Full name" required {...field("name")} />
            <Field label="Email" required inputMode="email" validate={validate_email.bool} errorMessage={validate_email.message()} {...field("email")} />
            <Field label="Mobile number" required inputMode="tel" validate={validate_phone.bool} errorMessage={validate_phone.message()} {...field("phone")} value={phone} />
            <Field label="City of residence" required {...field("residential_address")} />
            <Field label="Company or organisation" required {...field("company")} />
            <Field label="Industry experience in years" required inputMode="numeric" {...field("exp")} />
            <div>
              <Label htmlFor="isPICT" required>Are you an alumnus of PICT?</Label>
              <RadioButton id="isPICT" name="isPICT" options={yesNoOptions} value={formData.isPICT} onChange={handleChange} errorMessage={attempted && formData.isPICT === null && "Please select an option."} />
            </div>
            <Field label="Referred by" {...field("referral")} />
          </FormSection>

          <FormSection title="Domains you wish to judge">
            <Checkboxes name="domains" hint="Please select at least two." state={formData} setState={setFormData} options={impetus_domains} />
            {attempted && formData.domains.length < 2 && <FieldError>Please select at least two domains.</FieldError>}
          </FormSection>

          <FormSection title="Preferred time slots">
            <Checkboxes name="slots" hint="If you wish to judge both Impetus and Concepts, please select different time slots for each event." state={formData} setState={setFormData} options={getJudgingSlots(event_name)} />
            {attempted && !formData.slots.length && <FieldError>Please select at least one time slot.</FieldError>}
            <Field label="Minimum number of projects to judge" required type="number" min="5" className="sm:col-span-2" {...field("min_projects")} />
          </FormSection>

          <div className={actionsClass}>
            <FormButton loading={isLoading} text="Register" className="ml-auto" />
          </div>
        </form>
      )}
    </FormShell>
  );
};

export default JudgeRegister;

const Checkboxes = ({ options, name, hint, state, setState }) => {
  const toggle = ({ target: { value } }) => setState((prev) => ({
    ...prev,
    [name]: prev[name].includes(value) ? prev[name].filter((item) => item !== value) : [...prev[name], value],
  }));

  return (
    <>
      <p className="-mt-3 text-slate-300 sm:col-span-2">{hint}</p>
      {options.filter((option) => option.value).map(({ value, label }) => (
        <CheckTile key={value} name={name} value={value} checked={state[name].includes(value)} onChange={toggle}>{label}</CheckTile>
      ))}
    </>
  );
};
