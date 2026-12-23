import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { validate_isEmpty } from '../forms/utils';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import { generateOptions } from '../forms/utils';
import FormButton from '../forms/FormButton';
import { useEvaluateProjectMutation } from '../../app/services/judgeAPI';
import { toast } from 'react-toastify';


const initialState = {
  startUp: "1",
  impact: "1",
  original: "1",
  patent: "1",
  presentation: "1",
  relevance: "1",
  test: "1",
}

const EvaluateImpetus = () => {

  // const judge_data = JSON.parse(window.sessionStorage.getItem("judge_data"));
  const judge_data = JSON.parse(window.sessionStorage.getItem("judge_data") || "{}");

const jids = judge_data?.jids || [];
const jid = jids.find(id => id.startsWith("IM"));

  const [impetusResult, setImpetusResult] = useState(initialState);
  const { pid } = useParams();
  const [evaluateProject, { isLoading, isError, error }] = useEvaluateProjectMutation();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      await evaluateProject({data: {...impetusResult, pid, jid:jid}, event_name: 'impetus'}).unwrap();
      if(isError){
        throw error;
      }
      else{
        toast.success("Your evaluation has been submitted.")
        setImpetusResult(initialState);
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
    setImpetusResult({
      ...impetusResult,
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
      <p className='mt-2 text-slate-300'>Impetus. Please select a score for each criterion.</p>
    <form
      className="mt-6 grid gap-6 border-t border-slate-800 pt-8"
      onSubmit={handleSubmit}
    > 
      {renderSelect('Ability to execute the project as a start-up, or start-up enrolment (1 to 15)', generateOptions(1, 15), impetusResult.startUp, "startUp")}
      {renderSelect('Impact and applications (1 to 20)', generateOptions(1, 20), impetusResult.impact, "impact")}
      {renderSelect('Originality, creativity, clarity and innovation (1 to 20)', generateOptions(1, 20), impetusResult.original, "original")}
      {renderSelect('Patent or product readiness (1 to 10)', generateOptions(1, 10), impetusResult.patent, "patent")}
      {renderSelect('Presentation, questions and answers (1 to 15)', generateOptions(1, 15), impetusResult.presentation, "presentation")}
      {renderSelect('Relevance to society (1 to 10)', generateOptions(1, 10), impetusResult.relevance, "relevance")}
      {renderSelect('Testing or demonstration (1 to 10)', generateOptions(1, 10), impetusResult.test, "test")}

      {/* Submit Button */}
      <div className="pt-4">
        <FormButton loading={isLoading} onClick={handleSubmit} text='Submit evaluation'></FormButton>
      </div>
    </form>
    </div>
  )
}

export default EvaluateImpetus