import { useEffect, useState } from "react";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import FormButton from "../FormButton";

import { formatPhoneNumber, validate_email, validate_isEmpty, validate_phone, } from "../utils"; 
import { Select } from "../../ui/select";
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
  
  const handleAddMember = async () => {
    // if(validateMember(newMember)){
    //   toast.error('Fill all the required details correctly!')
    //   return
    // }
    newMember.id = Date.now();
    try{
      const memberFormData = new FormData();
      memberFormData.append("member_id", newMember.member_id);
      const tempMemberDetails = { ...newMember };
      delete tempMemberDetails.member_id;
      memberFormData.append("body", JSON.stringify(tempMemberDetails));
      const storedTicket = window.localStorage.getItem("ticket") || "";
const tempTicket = (event === ename) ? storedTicket : "";

      const response = await addMember({ event_name: event, ticket: tempTicket, data: memberFormData }).unwrap()
      window.localStorage.setItem('ticket', response.ticket);
      window.localStorage.setItem('event_name', event)
      const clg_id_name = newMember.member_id?.name;
      delete newMember.member_id;
      newMember.member_id = clg_id_name

      setMembers([...members, { ...newMember }])
      setNewMember(initialState);
      setPhone("");
    }
    catch(error){
      if(error?.status === 'FETCH_ERROR') toast.error('The image could not be uploaded. Please choose an image of up to 512 KB.');
      else toast.error(error?.data?.message || error?.message || 'Unable to add the member. Please try again.')
    }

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
    <form
      className="grid w-full grid-cols-1 gap-x-12 gap-y-10 p-5 sm:p-10 lg:grid-cols-[1.3fr_1fr]"
      onSubmit={handleSubmit}
    >
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-semibold tracking-tight">Team members</h2>
        <p className="mt-2 text-slate-300">
          The first member added is the team leader.
          {isTechfiestaSuccess && ' Members of TechFiesta teams are added automatically and cannot be extended.'}
        </p>
      </div>
      {/* Add New Member Form */}
      <div className="space-y-7">
        <div>
          <Label htmlFor="name" required>Name</Label>
          <Input
            disabled={isLoading}
            name="name"
            id="name"
            value={newMember.name}
            onChange={(e) =>
              setNewMember({ ...newMember, name: e.target.value })
            }
            validate={validate_isEmpty.bool}
            errorMessage={validate_isEmpty.message()}
            placeholder="Enter member's name"
          />
        </div>

        <div>
          <Label htmlFor="email" required>Email</Label>
          <Input
            disabled={isLoading}
            id="email"
            name="email"
            value={newMember.email}
            onChange={(e) =>
              setNewMember({ ...newMember, email: e.target.value })
            }
            validate={validate_email.bool}
            errorMessage={validate_email.message()}
            placeholder="Enter member's email"
          />
        </div>

        {/* Phone and Gender Side by Side */}
        <div className="sm:flex gap-4 max-sm:space-y-7">
          <div className="flex-1">
            <Label htmlFor="phone" required>Phone</Label>
            <Input
              disabled={isLoading}
              id="phone"
              name="phone"
              value={phone}
              onChange={(e) => {
                const { value } = e.target;
                const {formatted, numbersOnly} = formatPhoneNumber(value);
                setPhone(formatted)
                setNewMember({ ...newMember, phone: numbersOnly })
              }}
              validate={validate_phone.bool}
              errorMessage={validate_phone.message()}
              placeholder="Enter phone number"
            />
          </div>
          <div className="flex-1">
            <Label htmlFor="gender" required>Gender</Label>
            <Select
              id="gender"
              name="gender"
              disabled={isLoading}
              value={newMember.gender}
              onChange={(e) =>
                setNewMember({ ...newMember, gender: e.target.value })
              }
              options={[
                { value: "", label: "Select an option" },
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "other", label: "Other" },
              ]}
              validate={validate_isEmpty.bool}
              errorMessage={validate_isEmpty.message()}
            />
          </div>
        </div>

        <div className={!isPradnya ? 'hidden' : 'block'}>
          <Label htmlFor="codechef_id">CodeChef ID</Label>
          <Input
            disabled={isLoading}
            id="codechef_id"
            name="codechef_id"
            value={newMember.codechef_id}
            onChange={(e) =>
              setNewMember({ ...newMember, codechef_id: e.target.value })
            }
            placeholder="Enter member's CodeChef ID"
          />
        </div>

        {/* ID Card Photo Upload */}
        <div className="relative">
          <Label htmlFor="member_id" required>College identity card</Label>
          <FileUpload 
          id="member_id"
          value={newMember.member_id}
          disabled={isLoading}
          onChange={
            (files) => {
              setNewMember({...newMember, member_id: files[0]})
            }
          }
          />
        </div>

        <button
          type="button"
          onClick={handleAddMember}
          disabled={members.length === maxMembers || isLoading || isTechfiestaSuccess}
          className="btn btn-outline max-sm:w-full"
        >
          <IconUserPlus size={20} aria-hidden="true" /> {isLoading ? 'Adding member…' : 'Add member'}
        </button>
      </div>

      {/* Added Members Section */}
      <div>
        <h3 className="text-lg font-semibold tabular-nums">Your team ({members.length} of {maxMembers})</h3>
        {isGetMemsLoading && <p role="status" className="mt-4 text-slate-300">Retrieving members…</p>}
        {!isGetMemsLoading && members.length === 0 && (
          <p className="mt-4 text-slate-300">No members added yet. Complete the form and select “Add member”.</p>
        )}
        <ul className="mt-4 divide-y divide-slate-800">
          {[...members].sort((a, b) => new Date(a.id) - new Date(b.id)).map((member, index) => (
            <li key={member.id || member.email} className="flex items-start justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="font-medium">
                  {member.name}
                  {index === 0 && <span className="ml-2 text-sm text-orange-100">Team leader</span>}
                </p>
                <p className="mt-1 break-words text-sm text-slate-300">{member.email}</p>
                <p className="text-sm text-slate-300 tabular-nums">{member.phone}</p>
                {isPradnya && member.codechef_id && (
                  <p className="text-sm text-slate-300">CodeChef: {member.codechef_id}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDeleteMember(member.id, index)}
                disabled={isRemoveLoading}
                aria-label={`Remove ${member.name}`}
                className="grid size-11 shrink-0 place-items-center text-slate-300 transition-colors duration-200 hover:text-red-400 disabled:opacity-60"
              >
                <IconTrash size={20} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-between gap-4 lg:col-span-2">
        {!isPradnya && <FormButton isPrev onClick={() => prevStep()} />}
        <FormButton loading={isAddTechLoading} className="ml-auto" onClick={handleFinalSubmit} />
      </div>
      </form>
    }
    </>
  );
};

export default AddMemberStep;
