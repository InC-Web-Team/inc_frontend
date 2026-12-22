import { useEffect, useState } from "react";
import { Field, FormHeading, FormSection, actionsClass, formClass } from "../../ui/Field";
import { FieldError } from "../../ui/FieldError";
import { Label } from "../../ui/label";
import FormButton from "../FormButton";

import { formatPhoneNumber, showErrors, validateMember, validate_email, validate_phone } from "../utils";
import { cn } from "../../../lib/utils";
import { FileUpload } from '../../ui/file-upload'
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { submit_step2 } from "../../../app/features/form/formSlice";
import { useAddMemberMutation, useAddTechfiestaMembersMutation, useLazyGetMembersQuery, useLazyGetTechfiestaMembersQuery, useRemoveMemberMutation } from "../../../app/services/formAPI";
import scrollToTop from "../../../utils/scrollToTop";
import { IconTrash, IconUserPlus } from "@tabler/icons-react";

const initialState = {
  id: "",
  name: "",
  email: "",
  phone: "",
  gender: "",
  member_id: "",
  codechef_id: ""
}

const GENDERS = [
  { value: "", label: "Select an option" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const MAX_FILE_SIZE = 512 * 1024;

const AddMemberStep = ({ event, prevStep, nextStep, isPradnya }) => {
  
  const ename = window.localStorage.getItem('event_name');
  const form = JSON.parse(window.sessionStorage.getItem('form'));
  const ticket = window.localStorage.getItem('ticket') || '';
  const [minMembers, setMinMembers] = useState(1);
  const [maxMembers, setMaxMembers] = useState(6);
  const [ getMembers, { data, isSuccess, isFetching: isGetMemsLoading } ] = useLazyGetMembersQuery();
  const [ getTechfiestaMembers, { data: techfiestaMems, isSuccess: isTechfiestaSuccess, isLoading: isTechfiestaLoading, error: techerr, isError: isTechfiestaError } ] = useLazyGetTechfiestaMembersQuery();
  const [ addMember, { isLoading } ] = useAddMemberMutation()
  const [ removeMember, { isLoading: isRemoveLoading } ] = useRemoveMemberMutation();
  const [ addTechfiestaMembers, { isLoading: isAddTechLoading } ] = useAddTechfiestaMembersMutation();
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState(initialState);
  const dispatch = useDispatch()
  const [phone, setPhone] = useState("")
  const [attempted, setAttempted] = useState(false);
  const [formKey, setFormKey] = useState(0); // a new key clears the marks left on the fields

  const handleChange = ({ target: { name, value } }) => setNewMember({ ...newMember, [name]: value });
  
  useEffect(() => {
    scrollToTop()
    try {
      if(event === ename && form?.step1?.techfiesta === "1"){
        getTechfiestaMembers({team_id: form?.step1?.team_id, event});
      }
      else if(event === ename){
        getMembers(ticket);
      }
    } catch (error) {
      toast.error(error?.data?.message || error?.message || 'Unable to retrieve your team.')
    }
    if(event === "pradnya"){
      setMinMembers(1);
      setMaxMembers(2);
    }
    if(form?.step1?.domain === "DE"){
      setMinMembers(1);
      setMaxMembers(3);
    }
  }, []);

  useEffect(() => {
    if (isSuccess || isTechfiestaSuccess) {
      if (techfiestaMems?.team_json?.length > 0) {
        const mems = techfiestaMems.team_json.filter((mem) => {
          return mem.name || mem.email || mem.gender || mem.phone;
        })
        setMembers([...mems]);
      }
      else if(data?.step_2 && Array.isArray(data?.step_2)){
        setMembers([...data.step_2]);
      }
      else{
        // setMembers([...step2])
      }
    }
    else if(isTechfiestaError){
      toast.error(techerr?.data?.message || 'Unable to retrieve your TechFiesta team.');
      prevStep();
    }
  }, [data, isSuccess, techfiestaMems, isTechfiestaSuccess, isTechfiestaError]); 
  
  const isFull = members.length >= maxMembers;
  const hasUnsavedMember = Object.entries(newMember).some(([key, value]) => key !== 'id' && value);

  const clearMember = () => {
    setNewMember(initialState);
    setPhone("");
    setAttempted(false);
    setFormKey((key) => key + 1);
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (validateMember(newMember)) {
      setAttempted(true);
      showErrors(e.currentTarget.form);
      toast.error('Please complete the marked fields.');
      return;
    }
    const { member_id, ...details } = { ...newMember, id: Date.now() };
    try{
      const memberFormData = new FormData();
      memberFormData.append("member_id", member_id);
      memberFormData.append("body", JSON.stringify(details));
      const tempTicket = (event === ename && window.localStorage.getItem("ticket")) || "";
      const response = await addMember({ event_name: event, ticket: tempTicket, data: memberFormData }).unwrap()
      window.localStorage.setItem('ticket', response.ticket);
      window.localStorage.setItem('event_name', event)

      setMembers([...members, { ...details, member_id: member_id.name }])
      clearMember();
    }
    catch(error){
      if(error?.status === 'FETCH_ERROR') toast.error('The image could not be uploaded. Please choose an image of up to 512 KB.');
      else toast.error(error?.data?.message || error?.message || 'Unable to add the member. Please try again.')
    }
  };

  const chooseFile = ([file]) => {
    if (file.size > MAX_FILE_SIZE) toast.error('Please choose an image of up to 512 KB.');
    else setNewMember({ ...newMember, member_id: file });
  };

  const handleDeleteMember = async (id, index=0) => {
    try{
      if(form?.step1?.techfiesta === "0" || !form){
        await removeMember({ index, ticket }).unwrap()
      }
      setMembers((prev) => prev.filter((member) => member.id !== id));
      toast.success('Member removed.')
    }
    catch(error){
      // console.log(error)
      toast.error(error?.data?.message || error?.message  || 'Unable to remove the member. Please try again.')
    }
  };

  const handleSubmit = async () => {
    if (members.length < minMembers) {
      toast.info(`Please add at least ${minMembers} member${minMembers > 1 ? 's' : ''}.`)
      return;
    }
    else if (members.length > maxMembers) {
      toast.info(`A team may have at most ${maxMembers} members.`)
      return;
    }
    else{
      dispatch(submit_step2(members))
      nextStep()
    } 
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (hasUnsavedMember && !isFull) {
      toast.info('Please select “Add member” to save the details you have entered, or clear them.');
      return;
    }
    if(form?.step1?.techfiesta === "1"){
      try {
        await addTechfiestaMembers({ ticket, data: members }).unwrap();
        setNewMember(initialState);
        setPhone("");
        handleSubmit();
      } catch (error) {
        console.error(error);
        toast.error(error?.data?.message || error?.message  || 'Unable to add the members. Please try again.')
      }
    }
    else{
      handleSubmit();
    }
  }

  return (
    <>
    {isTechfiestaLoading ?
      <p role="status" className="grid min-h-[320px] place-items-center text-lg text-slate-300">Retrieving your TechFiesta team…</p>
    :
    <form className={formClass} noValidate>
      <FormHeading title="Team members">
        The first member added is the team leader. Your team may have up to {maxMembers} members.
        {isTechfiestaSuccess && ' Members of TechFiesta teams are added automatically and cannot be extended.'}
      </FormHeading>

      <section className="border-t border-line pt-8">
        <h3 className="flex items-baseline justify-between gap-4 text-xl font-semibold tracking-tight">
          Your team <span role="status" className="text-base font-medium tabular-nums text-slate-400">{members.length} of {maxMembers}</span>
        </h3>
        {isGetMemsLoading && <p role="status" className="mt-4 text-slate-300">Retrieving members…</p>}
        {!isGetMemsLoading && members.length === 0 && (
          <p className="mt-4 rounded-lg border border-dashed border-white-100/20 px-5 py-6 text-slate-300">
            No members yet. Begin with the team leader below.
          </p>
        )}
        <ul className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[repeat(2,minmax(0,1fr))]">
          {[...members].sort((a, b) => new Date(a.id) - new Date(b.id)).map((member, index) => (
            <li key={member.id || member.email} className="flex items-start gap-4 rounded-lg border border-white-100/[0.14] bg-white-100/[0.045] p-4">
              <span aria-hidden="true" className={cn('grid size-10 shrink-0 place-items-center rounded-full font-semibold', index === 0 ? 'bg-orange-100 text-primary' : 'bg-white-100/10')}>
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="break-words font-medium">{member.name}</p>
                {index === 0 && <p className="text-sm text-orange-100">Team leader</p>}
                <p className="mt-1 text-sm text-slate-300 [overflow-wrap:anywhere]">{member.email?.split("@")[0]}<wbr />@{member.email?.split("@")[1]}</p>
                <p className="text-sm tabular-nums text-slate-300">{member.phone}</p>
                {isPradnya && member.codechef_id && <p className="text-sm text-slate-300">CodeChef: {member.codechef_id}</p>}
              </div>
              <button
                type="button"
                onClick={() => handleDeleteMember(member.id, index)}
                disabled={isRemoveLoading}
                aria-label={`Remove ${member.name}`}
                className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center text-slate-400 transition-colors duration-200 hover:text-red-400 disabled:opacity-60"
              >
                <IconTrash size={20} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        {isFull && !isTechfiestaSuccess && <p className="mt-5 text-slate-300">Your team is complete.</p>}
      </section>

      {!isFull && !isTechfiestaSuccess && (
        <FormSection key={formKey} title={members.length ? 'Add another member' : 'Add the team leader'}>
          <Field label="Full name" id="name" required disabled={isLoading} value={newMember.name} onChange={handleChange} />
          <Field label="Email" id="email" required inputMode="email" disabled={isLoading} value={newMember.email} onChange={handleChange} validate={validate_email.bool} errorMessage={validate_email.message()} />
          <Field
            label="Phone" id="phone" required inputMode="tel" disabled={isLoading} value={phone}
            onChange={(e) => {
              const { formatted, numbersOnly } = formatPhoneNumber(e.target.value);
              setPhone(formatted);
              setNewMember({ ...newMember, phone: numbersOnly });
            }}
            validate={validate_phone.bool} errorMessage={validate_phone.message()}
          />
          <Field label="Gender" id="gender" required disabled={isLoading} options={GENDERS} value={newMember.gender} onChange={handleChange} />
          {isPradnya && <Field label="CodeChef ID (optional)" id="codechef_id" className="sm:col-span-2" disabled={isLoading} value={newMember.codechef_id} onChange={handleChange} />}
          <div className="sm:col-span-2">
            <Label htmlFor="member_id" required>College identity card</Label>
            <FileUpload id="member_id" value={newMember.member_id} disabled={isLoading} invalid={attempted && !newMember.member_id} onChange={chooseFile} />
            {attempted && !newMember.member_id && <FieldError>Please add an image of the identity card.</FieldError>}
          </div>
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button type="submit" onClick={handleAddMember} disabled={isLoading} className="btn btn-outline max-sm:w-full">
              <IconUserPlus size={20} aria-hidden="true" /> {isLoading ? 'Adding member…' : 'Add member'}
            </button>
            {hasUnsavedMember && !isLoading && (
              <button type="button" onClick={clearMember} className="btn text-slate-300 hover:text-white-100 max-sm:w-full">Clear</button>
            )}
          </div>
        </FormSection>
      )}

      <div className={actionsClass}>
        {!isPradnya && <FormButton isPrev onClick={() => prevStep()} />}
        <FormButton loading={isAddTechLoading} className="ml-auto" onClick={handleFinalSubmit} />
      </div>
    </form>
    }
    </>
  );
};

export default AddMemberStep;
