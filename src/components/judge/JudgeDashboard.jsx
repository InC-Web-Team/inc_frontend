import { Link } from 'react-router-dom'
import { IconArrowRight } from '@tabler/icons-react'
import { useGetJudgeQuery } from '../../app/services/judgeAPI'

const JudgeDashboard = () => {
  const judge_data = JSON.parse(window.sessionStorage.getItem("judge_data") || "{}");
  const jid = judge_data?.jids?.[0];
  const { data } = useGetJudgeQuery(jid, { skip: !jid });

  return (
    <section className='panel mx-auto max-w-7xl p-6 sm:p-12'>
      <h1 className='text-3xl font-bold tracking-tight sm:text-5xl'>Welcome{data?.name && `, ${data.name}`}</h1>
      <div className='mt-6 max-w-[68ch] space-y-4 leading-relaxed text-slate-300 sm:text-lg'>
        <p>
          Thank you for joining Impetus and Concepts (InC) 2027 as a judge. Your expertise and feedback are
          central to recognising innovation at this competition.
        </p>
        <p>
          Please assess each project allocated to you against the given criteria, and share your feedback with
          the participants.
        </p>
      </div>
      <Link to='/judge/evaluate' className='btn btn-primary mt-8'>
        View allocated projects <IconArrowRight size={20} aria-hidden='true' />
      </Link>
    </section>
  )
}

export default JudgeDashboard
