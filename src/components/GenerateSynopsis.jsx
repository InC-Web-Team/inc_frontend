import { useLazyGetSynopsisQuery } from '../app/services/adminAPI'
import { useState } from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { validate_isEmpty } from './forms/utils';
import FormButton from './forms/FormButton';
import { useNavigate, useParams } from 'react-router-dom';
import { Select } from './ui/select';
import { toast } from 'react-toastify';

const GenerateSynopsis = () => {
  const [getSynopsis, { isFetching }] = useLazyGetSynopsisQuery();
  const [ team_ids, setTeam_ids] = useState('');
  const { event_name } = useParams();
  const navigate = useNavigate();

  const handleGetSynopsis = async (value) => {
    let pdfUrl = '';
    if(value === 1){
      if(!team_ids.trim()){
        toast.info("Please enter at least one team ID.");
        return;
      }
      pdfUrl = await getSynopsis({event_name, team_ids})
      .unwrap()
      .catch((error) => {
        toast.error(error?.data?.message || error?.message || "Failed to fetch.");
      });
    }
    else if(value === 2){
      pdfUrl = await getSynopsis({event_name, team_ids: ''})
      .unwrap()
      .catch((error) => {
        toast.error(error?.data?.message || error?.message || "Failed to fetch.");
      })
    }
    if(pdfUrl) {
      const a = document.createElement("a");
      a.href = pdfUrl;
      a.download = `${event_name}_synopsis.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
    else{
      toast.error("Unable to download the synopsis. Please try again.");
    }
  }

  return (
    <section className='mx-auto flex min-h-[85vh] w-full max-w-xl flex-col justify-center px-4 pb-20 pt-28'>
      <form className='panel flex flex-col gap-7 p-6 sm:p-10' onSubmit={(e) => {e.preventDefault()}}>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>Project synopsis</h1>
          <p className='mt-2 text-slate-300'>Download the synopsis of selected teams, or of every verified team, as a PDF.</p>
        </div>
        <div>
          <Label htmlFor="event_name" required>Event</Label>
          <Select
            options={[
              { "value": "impetus", "label": "Impetus" },
              { "value": "concepts", "label": "Concepts" },
            ]}
            value={event_name}
            onChange={(e) => {navigate(`/generate-synopsis/${e.target.value}`)}}
            validate={validate_isEmpty.bool}
            errorMessage={validate_isEmpty.message()}
            id="event_name"
            name="event_name"
          />
        </div>
        <div>
          <Label htmlFor="team_ids">Team IDs, separated by commas</Label>
          <Input
            disabled={isFetching}
            name="team_ids"
            id="team_ids"
            value={team_ids}
            validate={validate_isEmpty.bool}
            errorMessage={validate_isEmpty.message()}
            onChange={(e) => setTeam_ids(e.target.value)}
            placeholder="For example, IM-AD0001, IM-ML0001"
          />
        </div>
        <div className='flex flex-wrap gap-4'>
          <FormButton onClick={() => handleGetSynopsis(1)} text='Download selected' isDisabled={isFetching} />
          <button type='button' className='btn btn-outline' onClick={() => handleGetSynopsis(2)} disabled={isFetching}>Download all</button>
        </div>
        {isFetching && <p role='status' className='text-slate-300'>Preparing your document…</p>}
      </form>
    </section>
  )
}

export default GenerateSynopsis
