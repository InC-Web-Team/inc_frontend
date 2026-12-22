import { useEffect, useState } from "react";
import { getJudgingSlots } from "../forms/constants";
import { useGetJudgeQuery } from "../../app/services/judgeAPI";

const JudgeProfile = () => {
  const judge_data = JSON.parse(window.sessionStorage.getItem("judge_data"))
  const jid = judge_data?.jids?.[0];
  const { data, isSuccess } = useGetJudgeQuery(jid, { skip: !jid });
  const [judgeData, setJudgeData] = useState();
  const event_name = jid?.slice(0, 2).toLowerCase() === 'im' ? 'impetus' : 'concepts';
  const slots = getJudgingSlots(event_name)

  useEffect(() => {
    if(isSuccess){
      setJudgeData(data);
    }
  }, [isSuccess, data])
    

  const facts = [
    ["Phone", judgeData?.phone],
    ["Email", judgeData?.email],
    ["Company or organisation", judgeData?.company],
    ["City of residence", judgeData?.residential_address],
    ["Domains", judgeData?.domains?.join(", ")],
  ];

  return (
    <section className="panel mx-auto max-w-3xl p-6 sm:p-10">
      <h1 className="text-3xl font-bold tracking-tight">{judgeData?.name || "Judge profile"}</h1>
      <p className="mt-2 text-slate-300">Judge, InC 2027</p>
      <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label} className="border-t border-slate-800 py-4">
            <dt className="text-sm text-slate-400">{label}</dt>
            <dd className="mt-1 break-words font-medium">{value || "Not provided"}</dd>
          </div>
        ))}
        <div className="border-t border-slate-800 py-4 sm:col-span-2">
          <dt className="text-sm text-slate-400">Time slots</dt>
          <dd className="mt-1 font-medium">
            <ul className="space-y-1">
              {judgeData?.slots?.map((slot) => (
                <li key={slot}>{slots.find((s) => s.value === slot)?.label || "Unknown slot"}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </section>
  );
};

export default JudgeProfile;
