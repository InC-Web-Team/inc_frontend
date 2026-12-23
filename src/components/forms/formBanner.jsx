import { cn } from "../../lib/utils";

const Fact = ({ label, children }) => (
	<div>
		<dt className="text-sm text-slate-400">{label}</dt>
		<dd className="mt-1 font-medium">{children}</dd>
	</div>
);

// The page heading for one event. Children render as the action on the right.
const FormsBanner = ({ as: Heading = "h1", logo, eventName, eventDescription, eventEligibility, fees, min_team_size, max_team_size, className, children }) => (
	<div className={cn("panel mx-auto flex w-full max-w-7xl flex-col gap-6 p-6 sm:flex-row sm:gap-8 sm:p-8", className)}>
		<img src={logo} alt="" className="size-20 shrink-0 rounded-full sm:size-28" />
		<div className="min-w-0 flex-1">
			<Heading className="text-3xl font-bold tracking-tight sm:text-4xl">{eventName}</Heading>
			{eventDescription && <p className="mt-2 text-slate-300 sm:text-lg">{eventDescription}</p>}
			{(eventEligibility || fees || max_team_size) && (
				<dl className="mt-6 flex flex-wrap gap-x-12 gap-y-4">
					{max_team_size && <Fact label="Team size">{min_team_size} to {max_team_size} members</Fact>}
					{fees && <Fact label="Fee per team">{fees} national, free international</Fact>}
					{eventEligibility && (
						<Fact label="Eligibility">
							{eventEligibility.split('#$').map((criteria) => <span key={criteria} className="block">{criteria}</span>)}
						</Fact>
					)}
				</dl>
			)}
		</div>
		{children && <div className="flex shrink-0 items-center">{children}</div>}
	</div>
);

export default FormsBanner;
