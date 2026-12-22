import { useEffect, useState, useCallback } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import FormButton from "./FormButton";

import { logo } from "../../assets";
import FormsBanner from "./formBanner";

import { validate_isEmpty, validate_email, validate_phone, validateJudgeForm } from "./utils";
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
      toast.error('Please complete all required fields correctly.');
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

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-8">
    <FormsBanner
      logo={eventsData[event_name]?.logo || logo}
      eventName={`Judge registration for ${eventsData[event_name]?.name || "InC"}`}
      eventDescription={eventsData[event_name]?.short_desc}
    />
    <div className="panel mt-8">
    {isSuccess ? 
    <div role="status" className="flex flex-col items-start gap-4 p-6 sm:p-10">
      <IconCircleCheck className="text-light-blue" size={56} aria-hidden="true" />
      <h2 className="text-3xl font-semibold tracking-tight">Thank you for registering</h2>
      <p className="text-lg text-slate-300">Your sign-in details will be sent to you by email.</p>
    </div>
    :
    <form
      className="grid w-full grid-cols-1 gap-x-8 gap-y-7 p-5 sm:grid-cols-2 sm:p-10"
      onSubmit={handleSubmit}
    > 
      {/* Name */}
      <div className="">
        <Label htmlFor="name" required>Full name</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          validate={validate_isEmpty.bool}
          errorMessage={validate_isEmpty.message()}
          placeholder="Enter name"
        />
      </div>

      {/* Email */}
      <div>
        <Label htmlFor="email" required>Email</Label>
        <Input
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          validate={validate_email.bool}
          errorMessage={validate_email.message()}
          placeholder="Enter email"
        />
      </div>

      {/* Phone */}
      <div>
        <Label htmlFor="phone" required>Mobile number</Label>
        <Input
          id="phone"
          name="phone"
          value={phone}
          onChange={handleChange}
          validate={validate_phone.bool}
          errorMessage={validate_phone.message()} 
          placeholder="Enter mobile number"
        />
      </div>

      {/* Company/Organization */}
      <div className="sm:col-span-2">
        <Label htmlFor="company" required>Company or organisation</Label>
        <Input
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          validate={validate_isEmpty.bool}
          errorMessage={validate_isEmpty.message()}
          placeholder="Enter company or organisation"
        />
      </div>

      {/* Residential Address */}
      <div className="sm:col-span-2">
        <Label htmlFor="residential_address" required>City of residence</Label>
        <Input
          id="residential_address"
          name="residential_address"
          value={formData.residential_address}
          onChange={handleChange}
          validate={validate_isEmpty.bool}
          errorMessage={validate_isEmpty.message()}
          placeholder="Enter your city of residence"
        />
      </div>

      {/* Experience */}
      <div className="">
        <Label htmlFor="exp" required>Industry experience in years</Label>
        <Input
          id="exp"
          name="exp"
          value={formData.exp}
          onChange={handleChange}
          validate={validate_isEmpty.bool}
          errorMessage={validate_isEmpty.message()}
          placeholder="Enter industry experience in years"
        />
      </div>

      {/* Min Projects */}
      <div className="">
        <Label htmlFor="min_projects" required>Minimum number of projects to judge</Label>
        <Input
          id="min_projects"
          name="min_projects"
          min="5"
          type='number'
          value={formData.min_projects}
          onChange={handleChange}
          validate={validate_isEmpty.bool}
          errorMessage={validate_isEmpty.message()}
          placeholder="Enter minimum number of projects you wish to judge"
        />
      </div>

      {/* Select Domains for Judging */}
      <div className="sm:col-span-2">
        <p className="mb-2 font-medium">Domains you wish to judge <span className="text-orange-100">*</span></p>
        <Checkboxes label='Select Domain(s) for Judging' name='domains' state={formData} setState={setFormData} options={impetus_domains} error={initialState.domains} required />
      </div>

      {/* Select Slot(s) for Judging */}
      <div className="sm:col-span-2">
  <p className="font-medium">Preferred time slots <span className="text-orange-100">*</span></p>

  <p className="mb-2 mt-1 text-sm text-slate-300">
    If you wish to judge both Impetus and Concepts, please select different time slots for each event.
  </p>

  <Checkboxes
    label="Select Slot(s) for Judging"
    name="slots"
    state={formData}
    setState={setFormData}
    options={getJudgingSlots(event_name)}
    error={initialState.domains}
    required
  />
</div>

      {/* PICT alumnus */}
      <div className="">
        <Label htmlFor="isPICT" required>Are you an alumnus of PICT?</Label>
        <RadioButton
          id="isPICT"
          name="isPICT"
          options={yesNoOptions}
          errorMessage={attempted && formData.isPICT === null && "Please select an option."}
          onChange={handleChange}
          className=""
        />
      </div>

      {/* Referral */}
      <div className="">
        <Label htmlFor="referral">Referred by</Label>
        <Input
          id="referral"
          name="referral"
          value={formData.referral}
          onChange={handleChange}
          validate={validate_isEmpty.bool}
          errorMessage={validate_isEmpty.message()}
          placeholder="Enter the name of the person who referred you"
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end sm:col-span-2">
        <FormButton loading={isLoading} className={``} onClick={handleSubmit} text={'Register'}></FormButton>
      </div>
    </form>}
    </div>
    </section>
  );
};

export default JudgeRegister;

function Checkboxes({ options, name, state, setState }) {
    const handleCheckboxChange = useCallback((e) => {
        const { value } = e.target
        setState(prevState => {
            let newState = { ...prevState }
            if (!newState[name].includes(value)) {
                newState[name] = [...newState[name], value]
            } else {
                newState[name] = newState[name].filter(item => item !== value)
            }
            return newState
        })
    }, [setState, state])

    return (
      <div className='w-full pt-2 relative'>
        <div className='grid gap-3 sm:grid-cols-2'>
          {options.map(option => {
            return (
              option.value && 
              <div className='flex min-h-[32px] items-center gap-3' key={option?.value + '_' + name}>
                <input type='checkbox' name={name} id={option?.value + '_' + name} value={option?.value} checked={state[name].includes(option?.value)} onChange={handleCheckboxChange} required={option?.required ? 'required' : ''} className='size-5 shrink-0' />
                <label htmlFor={option?.value + '_' + name} className={``}>{option?.label}</label>
              </div>
            )
          })}
        </div>
      </div>
    )
}