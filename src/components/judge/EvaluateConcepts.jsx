import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { validate_isEmpty } from '../forms/utils';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import { generateOptions } from '../forms/utils';
import FormButton from '../forms/FormButton';
import { toast } from 'react-toastify';
import { useEvaluateProjectMutation } from '../../app/services/judgeAPI';


const initialState = {
  innovation: "1",
  approachToIdeas: "1",
  approachToImplementation: "1",
  principles: "1",
  presentation: "1",
}

const EvaluateConcepts = () => {

  const judge_data = JSON.parse(window.sessionStorage.getItem("judge_data"));
  const jids = judge_data?.jids || [];
  const jid = jids.find(id => id.startsWith("CO"));
  const [conceptsResult, setConceptsResult] = useState(initialState);
  const { pid } = useParams();
  const [evaluateProject, { isLoading, isError, error }] = useEvaluateProjectMutation();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      await evaluateProject({data: {...conceptsResult, pid, jid:jid}, event_name: 'concepts'}).unwrap();
      if(isError){
        throw error;
      }
      else{
        toast.success("Your evaluation has been submitted.")
        setConceptsResult(initialState);
        navigate('/judge/evaluate');
      }
    }
    catch(error){
      console.error(error);
      toast.error(error?.data?.message || error?.message || 'Something went wrong');
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConceptsResult({
      ...conceptsResult,
      [name] : value,
    });
  };

  const renderSelect = (label, options, value, id) => {
    return (
      <div>
        <Label htmlFor={id} required>{label}</Label>
        <Select
          options={options}
          value={value}
          onChange={handleChange}
          validate={validate_isEmpty.bool}
          errorMessage={validate_isEmpty.message()}
          id={id}
          name={id}
        />
      </div>
    )
  }

  return (
    <div className='panel mx-auto w-full max-w-3xl p-6 sm:p-10'>
      <h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>Evaluate {pid}</h1>
      <p className='mt-2 text-slate-300'>Concepts. Please select a score for each criterion.</p>
    <form
      className="mt-6 grid gap-6 border-t border-slate-800 pt-8"
      onSubmit={handleSubmit}
    > 
      {renderSelect('Significance, originality and innovative ideas (1 to 10)', generateOptions(1, 10), conceptsResult.innovation, "innovation")}
      {renderSelect('Overall design and methodology (1 to 10)', generateOptions(1, 10), conceptsResult.approachToIdeas, "approachToIdeas")}
      {renderSelect('Implementation (5) and demonstration (5) (1 to 10)', generateOptions(1, 10), conceptsResult.approachToImplementation, "approachToImplementation")}
      {renderSelect('Result and contribution (1 to 10)', generateOptions(1, 10), conceptsResult.principles, "principles")}
      {renderSelect('Presentation, questions and answers (1 to 10)', generateOptions(1, 10), conceptsResult.presentation, "presentation")}

      {/* Submit Button */}
      <div className="pt-4">
        <FormButton loading={isLoading} onClick={handleSubmit} text='Submit evaluation'></FormButton>
      </div>
    </form>
    </div>
  )
}

export default EvaluateConcepts