import { useState } from 'react';
import { toast } from 'react-toastify';
import { FieldError } from '../ui/FieldError';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { API_BASE } from '../../app/config/api';

const API_BASE_M= `${API_BASE}/view/admin`;

const ProjectReallocate = () => {
    const [searchPid, setSearchPid] = useState("");
    const [hasSearched, setHasSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [problem, setProblem] = useState(null);
    const [allocatedJudges, setAllocatedJudges] = useState([]);
    const [availableJudges, setAvailableJudges] = useState([]);
    const [selectedJudgeId, setSelectedJudgeId] = useState(null);
    const [reallocationHistory, setReallocationHistory] = useState([]);
    const [poolSearch, setPoolSearch] = useState("");

    // Filter available judges
    const filteredAvailableJudges = availableJudges.filter((judge) => {
        const query = poolSearch.trim().toLowerCase();
        if (!query) return true;
        return (
            judge.id.toLowerCase().includes(query) ||
            judge.name.toLowerCase().includes(query) ||
            judge.expertise.toLowerCase().includes(query)
        );
    });

    // Fetch project data
    const fetchProject = async (pid) => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(`${API_BASE_M}/project-reallocation/${pid}`, {
                headers: { 'Content-Type': 'application/json' },
  method: 'GET',
  credentials: 'include'
});
            const data = await res.json();

            if (!data.success) {
                throw new Error(data.message || "Failed to fetch project");
            }

            setProblem({
                pid: data.project.pid,
                title: data.project.title,
                domain: data.project.domain,
                description: data.project.description,
            });

            setAllocatedJudges(data.allocatedJudges.map(j => ({
                id: j.id,
                name: j.name,
                expertise: j.expertise,
                evaluated: j.evaluated || false
            })));

            setAvailableJudges(data.availableJudges.map(j => ({
                id: j.id,
                name: j.name,
                expertise: j.expertise
            })));

            setHasSearched(true);
            setReallocationHistory([]); 
        } catch (err) {
            setError(err.message);
            setHasSearched(false);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const trimmed = searchPid.trim().toUpperCase();
        if (trimmed) {
            fetchProject(trimmed);
        }
    };

    const handleSelectToReplace = (id) => {
        setSelectedJudgeId(prev => prev === id ? null : id);
    };

    const handleSwap = async (newJudge) => {
        if (!selectedJudgeId || !problem) return;

        const oldJudge = allocatedJudges.find(j => j.id === selectedJudgeId);
        if (!oldJudge) return;

        try {
            const res = await fetch(`${API_BASE_M}/reallocate-judge`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include' ,
                body: JSON.stringify({
                    pid: problem.pid,
                    oldJid: oldJudge.id,
                    newJid: newJudge.id
                })
            });

            const data = await res.json();

            if (!data.success) {
                toast.error(data.message || 'The judge could not be reallocated.');
                return;
            }

            setAllocatedJudges(prev =>
                prev.map(j => j.id === selectedJudgeId ? { ...newJudge, evaluated: false } : j)
            );

            setAvailableJudges(prev => {
                const filtered = prev.filter(j => j.id !== newJudge.id);
                return [...filtered, { ...oldJudge }];
            });

            const now = new Date();
            setReallocationHistory(prev => [...prev, {
                from: oldJudge.name,
                to: newJudge.name,
                date: now.toISOString().split('T')[0],
                timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);

            setSelectedJudgeId(null);
            toast.success('The judge has been reallocated.');

        } catch (err) {
            console.error(err);
            toast.error('Unable to reach the server. Please try again.');
        }
    };

    const judgeInfo = (judge) => (
        <div className="min-w-0">
            <p className="text-sm text-slate-400">{judge.id}</p>
            <p className="font-semibold">{judge.name}</p>
            <p className="text-sm text-slate-300">{judge.expertise}</p>
            {judge.evaluated && <p className="mt-1 text-sm text-light-blue">Already evaluated</p>}
        </div>
    );

    return (
        <section className="mx-auto w-full max-w-7xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Reallocate a judge</h2>
            <p className="mt-2 max-w-[60ch] text-slate-300">Search for a project, choose the judge to replace, then assign another.</p>

            <form onSubmit={handleSearch} className="mt-8 max-w-xl">
                <Label htmlFor="pid">Project ID</Label>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Input id="pid" value={searchPid} onChange={(e) => setSearchPid(e.target.value)} placeholder="For example, IM-ML0001" />
                    <button type="submit" disabled={loading} className="btn btn-primary">{loading ? "Searching…" : "Search"}</button>
                </div>
                {error && <FieldError>{error}</FieldError>}
            </form>

            {hasSearched && problem && (
                <div className="mt-10 space-y-10">
                    <div className="panel p-6 sm:p-8">
                        <p className="text-sm text-slate-400">{problem.pid}, {problem.domain}</p>
                        <h3 className="mt-1 text-2xl font-semibold tracking-tight">{problem.title}</h3>
                        <p className="mt-3 max-w-[75ch] text-slate-300">{problem.description}</p>
                    </div>

                    <div className="grid gap-10 lg:grid-cols-2">
                        <div>
                            <h3 className="text-xl font-semibold">Allocated judges ({allocatedJudges.length})</h3>
                            {allocatedJudges.length === 0 && <p className="mt-4 text-slate-300">No judges are allocated to this project yet.</p>}
                            <ul className="mt-4 border-b border-slate-800">
                                {allocatedJudges.map((judge) => (
                                    <li key={judge.id} className="flex items-center justify-between gap-4 border-t border-slate-800 py-4">
                                        {judgeInfo(judge)}
                                        <button
                                            type="button"
                                            aria-pressed={selectedJudgeId === judge.id}
                                            onClick={() => handleSelectToReplace(judge.id)}
                                            className={`btn ${selectedJudgeId === judge.id ? "btn-primary" : "btn-outline"}`}
                                        >
                                            {selectedJudgeId === judge.id ? "Selected" : "Replace"}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold">Available judges ({filteredAvailableJudges.length})</h3>
                            <Input
                                className="mt-4"
                                aria-label="Search available judges"
                                value={poolSearch}
                                onChange={(e) => setPoolSearch(e.target.value)}
                                placeholder="Search by ID, name or expertise"
                            />
                            <ul className="mt-4 max-h-[520px] overflow-y-auto border-b border-slate-800 pr-2">
                                {filteredAvailableJudges.map((judge) => (
                                    <li key={judge.id} className="flex items-center justify-between gap-4 border-t border-slate-800 py-4">
                                        {judgeInfo(judge)}
                                        <button type="button" onClick={() => handleSwap(judge)} disabled={!selectedJudgeId} className="btn btn-outline">Assign</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {reallocationHistory.length > 0 && (
                        <div>
                            <h3 className="text-xl font-semibold">Changes made in this session</h3>
                            <ul className="mt-4 border-b border-slate-800">
                                {reallocationHistory.map((entry, i) => (
                                    <li key={i} className="flex flex-wrap justify-between gap-4 border-t border-slate-800 py-4">
                                        <span>{entry.from} replaced by <strong className="font-semibold">{entry.to}</strong></span>
                                        <span className="text-sm text-slate-400">{entry.timestamp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </section>
    );
};

export default ProjectReallocate;