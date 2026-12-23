import { useEffect, useState } from 'react'
import FormButton from '../forms/FormButton'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useGetRegistrationsCountQuery, } from '../../app/services/adminAPI';
import Loader from '../ui/Loader';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

ChartJS.register(ArcElement, Tooltip, Legend);

const AdminDashboard = () => {
  const [impetus, setImpetus] = useState(0);
  const [impetusPending, setImpetusPending] = useState(0);
  const [impetusIncomplete, setImpetusIncomplete] = useState(0);
  const [concepts, setConcepts] = useState(0);
  const [conceptsPending, setConceptsPending] = useState(0);
  const [conceptsIncomplete, setConceptsIncomplete] = useState(0);
  const [pradnya, setPradnya] = useState(0);
  const [pradnyaPending, setPradnyaPending] = useState(0);
  const [pradnyaIncomplete, setPradnyaIncomplete] = useState(0);
  const [totalRegs, setTotalRegs] = useState(0);

  const { data, isFetching, isSuccess, isError, error } = useGetRegistrationsCountQuery();

  useEffect(() => {
    if(isSuccess){
      setImpetus(data.impetus_verified);
      setImpetusPending(data.impetus_pending);
      setImpetusIncomplete(data.impetus_incomplete);
      setConcepts(data.concepts_verified);
      setConceptsPending(data.concepts_pending)
      setConceptsIncomplete(data.concepts_incomplete)
      setPradnya(data.pradnya_verified);
      setPradnyaPending(data.pradnya_pending)
      setPradnyaIncomplete(data.pradnya_incomplete)
      setTotalRegs(data.impetus_verified + data.impetus_pending + data.concepts_verified + data.concepts_pending + data.pradnya_verified + data.pradnya_pending)
    }
    else if(isError){
      console.error(error);
      toast.error(error?.data?.message || error?.message || 'Unable to load the data. Please try again.');
    }
  }, [isSuccess, isError, error, data])

  return (
    <section className='w-full max-w-7xl mx-auto flex flex-col gap-8'>
      <h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>Total registrations: <span className='tabular-nums text-orange-100'>{totalRegs}</span></h1>
      <div className='grid gap-5 md:grid-cols-3 lg:gap-6 [&>*]:min-w-0'>
        <DashboardCard event_name={'Impetus'} verified={impetus} pending={impetusPending} incomplete={impetusIncomplete} isLoading={isFetching} />
        <DashboardCard event_name={'Concepts'} verified={concepts} pending={conceptsPending} incomplete={conceptsIncomplete} isLoading={isFetching} />
        <DashboardCard event_name={'Pradnya'} verified={pradnya} pending={pradnyaPending} incomplete={pradnyaIncomplete} isLoading={isFetching} />
      </div>
    </section>
  )
}

export default AdminDashboard

const DashboardCard = ({ event_name, verified, pending, incomplete, isLoading }) => {
  const navigate = useNavigate();

  const data = {
    labels: ["Verified", "Pending", "Incomplete"],
    datasets: [
      {
        data: [verified, pending, incomplete],
        backgroundColor: [
          '#5F9DF7',
          '#d4621c',
          '#475569',
        ],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className='panel flex h-[400px] flex-col items-center justify-between p-5 lg:h-[450px] lg:p-8'>
      <h2 className='text-2xl font-semibold'>{event_name}</h2>
      {isLoading ? <Loader /> : 
      <div className='h-[250px] w-full max-w-[300px]'>
        <Doughnut 
          data={data} 
          options={{ maintainAspectRatio: false, aspectRatio: 1, plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1', boxWidth: 10, boxHeight: 10, usePointStyle: true, font: { family: 'Poppins' } } } } }}
        />
      </div>}
      <FormButton text='Review entries' onClick={() => navigate(`/admin/verify/${event_name.toLowerCase()}`)} />
    </div>
  )
}