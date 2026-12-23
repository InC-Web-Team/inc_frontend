import { useEffect, useState, useMemo } from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import EventTabs from './EventTabs';
import { Chip, Box, Typography, TextField, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { API_BASE } from '../../app/config/api';

const AdminViewAllocations = () => {
  const [activeTab, setActiveTab] = useState('impetus');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterOnlineStatus, setFilterOnlineStatus] = useState('all');
  const [filterDomain, setFilterDomain] = useState('all');
  const [filterSlot, setFilterSlot] = useState('all');
  const [searchEmail, setSearchEmail] = useState('');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paginationModel, setPaginationModel] = useState({ pageSize: 10, page: 0 });

  // Fetch data from backend
  useEffect(() => {
    const fetchAllocations = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${API_BASE}/view/admin/allocations?event=${activeTab}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include'
        });

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }

        const data = await response.json();

        if (data.success) {
          const newRows = data.judges.map((judge, index) => {
            const allocatedPids = judge.allocated_projects
              ? judge.allocated_projects.split(',').filter(Boolean)
              : [];

            let evaluatedCount = 0;

            const projectData = Array.from({ length: 7 }, (_, i) => {
              const pid = allocatedPids[i] || '-';

              if (pid === '-') {
                return { pid: '-', chip: null };
              }

              const project = judge.projects?.find(p => p.pid === pid);
              const isEvaluated = project ? project.evaluated : false;

              if (isEvaluated) evaluatedCount++;

              return {
                pid,
                chip: (
                  <Chip
                    label={isEvaluated ? "Evaluated" : "Pending"}
                    color={isEvaluated ? "success" : "warning"}
                    size="small"
                    sx={{ fontWeight: 500, minWidth: 110, height: 28 }}
                  />
                )
              };
            });

            const totalAllocated = allocatedPids.length;
            const remaining = totalAllocated - evaluatedCount;

            return {
              id: index,
              jid: judge.jid,
              name: judge.name,
              email: judge.email || 'N/A',
              phone: judge.phone || 'N/A',
              status: judge.is_online ? 'Online' : 'Offline',
              mode: judge.mode || 'Offline',
              domains: judge.domains || [],
              slots: judge.slots || [],
              totalAllocated,
              totalEvaluated: evaluatedCount,
              remaining,
              evaluationStatus: judge.evaluationStatus || 'incomplete',
              // Project columns
              ...projectData.reduce((acc, p, i) => {
                acc[`proj${i + 1}`] = p.pid;
                acc[`proj${i + 1}Chip`] = p.chip;
                return acc;
              }, {})
            };
          });

          setRows(newRows);
        }
      } catch (err) {
        console.error('Error fetching allocations:', err);
        setError('Failed to load judge allocations. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllocations();
  }, [activeTab]);

  // Get unique domains and slots for filters
  const uniqueDomains = useMemo(() => {
    const domainsSet = new Set();
    rows.forEach(row => {
      if (row.domains && Array.isArray(row.domains)) {
        row.domains.forEach(domain => domainsSet.add(domain));
      }
    });
    return ['all', ...Array.from(domainsSet).sort()];
  }, [rows]);

  const uniqueSlots = useMemo(() => {
    const slotsSet = new Set();
    rows.forEach(row => {
      if (row.slots && Array.isArray(row.slots)) {
        row.slots.forEach(slot => slotsSet.add(slot));
      }
    });
    return ['all', ...Array.from(slotsSet).sort()];
  }, [rows]);

  // Filtered rows based on status, online status, domain, slot, and email search
  const filteredRows = useMemo(() => {
    let filtered = rows;
    
    // Filter by evaluation status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(row => row.evaluationStatus === filterStatus);
    }
    
    // Filter by online status
    if (filterOnlineStatus !== 'all') {
      filtered = filtered.filter(row => 
        filterOnlineStatus === 'online' ? row.status === 'Online' : row.status === 'Offline'
      );
    }
    
    // Filter by domain
    if (filterDomain !== 'all') {
      filtered = filtered.filter(row => 
        row.domains && row.domains.includes(filterDomain)
      );
    }
    
    // Filter by slot
    if (filterSlot !== 'all') {
      filtered = filtered.filter(row => 
        row.slots && row.slots.includes(filterSlot)
      );
    }
    
    // Filter by email search
    if (searchEmail.trim()) {
      filtered = filtered.filter(row => 
        row.email.toLowerCase().includes(searchEmail.toLowerCase())
      );
    }
    
    // Add serial number to each filtered row
    return filtered.map((row, index) => ({
      ...row,
      serialNo: index + 1
    }));
  }, [rows, filterStatus, filterOnlineStatus, filterDomain, filterSlot, searchEmail]);

  // Summary Counts
  const summary = useMemo(() => {
    const completed = rows.filter(r => r.evaluationStatus === 'completed').length;
    const partial = rows.filter(r => r.evaluationStatus === 'partial').length;
    const incomplete = rows.filter(r => r.evaluationStatus === 'incomplete').length;
    const online = rows.filter(r => r.status === 'Online').length;
    const offline = rows.filter(r => r.status === 'Offline').length;

    return {
      total: rows.length,
      completed,
      partial,
      incomplete,
      online,
      offline
    };
  }, [rows]);

  // Columns Definition
  const selectEvent = (event) => {
    setActiveTab(event);
    setFilterStatus('all');
    setFilterOnlineStatus('all');
    setFilterDomain('all');
    setFilterSlot('all');
    setSearchEmail('');
  };

  const columns = [
    { 
      field: 'serialNo', 
      headerName: 'S.No', 
      width: 80, 
      minWidth: 80,
      sortable: false,
      filterable: false
    },
    { field: 'jid', headerName: 'Judge ID', width: 140, minWidth: 140 },
    { field: 'name', headerName: 'Judge Name', width: 200, minWidth: 200 },
    { field: 'email', headerName: 'Email', width: 250, minWidth: 200, flex: 1 },
    { field: 'phone', headerName: 'Phone', width: 150, minWidth: 130 },

    // Domains Column - Show all domains without truncation
    {
      field: 'domains',
      headerName: 'Domains',
      width: 400,
      minWidth: 350,
      flex: 1,
      sortable: true,
      valueGetter: (params) => {
        const domains = params.row?.domains;
        return Array.isArray(domains) ? domains.join(', ') : '';
      },
      renderCell: (params) => {
        const domains = params.row?.domains || [];

        if (!domains.length) {
          return (
            <span className="text-slate-400 text-sm italic">
              No domains
            </span>
          );
        }

        return (
          <Box sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 0.5,
            alignItems: 'center',
            width: '100%',
            overflow: 'visible',
          }}>
            {domains.map((domain, idx) => (
              <Chip
                key={idx}
                label={domain}
                size="small"
                sx={{
                  bgcolor: '#060C1C',
                  color: '#e2e8f0',
                  fontSize: '0.75rem',
                  height: 24,
                  '& .MuiChip-label': {
                    px: 1,
                    fontWeight: 500
                  }
                }}
              />
            ))}
          </Box>
        );
      },
    },

    // Slots Column - Show all slots without truncation
    {
      field: 'slots',
      headerName: 'Slots',
      width: 400,
      minWidth: 350,
      flex: 1,
      sortable: true,
      valueGetter: (params) => {
        const slots = params.row?.slots;
        return Array.isArray(slots) ? slots.join(', ') : '';
      },
      renderCell: (params) => {
        const slots = params.row?.slots || [];

        if (!slots.length) {
          return (
            <span className="text-slate-400 text-sm italic">
              No slots
            </span>
          );
        }

        return (
          <Box sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 0.5,
            alignItems: 'center',
            width: '100%',
            overflow: 'visible',
          }}>
            {slots.map((slot, idx) => (
              <Chip
                key={idx}
                label={slot}
                size="small"
                sx={{
                  bgcolor: '#060C1C',
                  color: '#e2e8f0',
                  fontSize: '0.75rem',
                  height: 24,
                  '& .MuiChip-label': {
                    px: 1,
                    fontWeight: 500
                  }
                }}
              />
            ))}
          </Box>
        );
      },
    },

    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      minWidth: 130,
      renderCell: (params) => (
        <Box className={`inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium
          ${params.value === 'Online'
            ? 'border border-light-blue text-light-blue'
            : 'border border-slate-600 text-slate-300'}`}>
          {params.value}
        </Box>
      ),
    },
    { field: 'mode', headerName: 'Mode', width: 110, minWidth: 110 },

    {
      field: 'totalEvaluated',
      headerName: 'Evaluated',
      width: 130,
      minWidth: 130,
      renderCell: (params) => (
        <Typography fontWeight={600} color="#5F9DF7" fontSize="0.9rem">
          {params.value} / {params.row.totalAllocated}
        </Typography>
      ),
    },
    {
      field: 'remaining',
      headerName: 'Remaining',
      width: 110,
      minWidth: 110,
      renderCell: (params) => (
        <Typography fontWeight={600} color={params.value > 0 ? "#d4621c" : "#5F9DF7"} fontSize="0.9rem">
          {params.value}
        </Typography>
      ),
    },

    // 7 Project Columns
    ...Array.from({ length: 7 }, (_, i) => ({
      field: `proj${i + 1}`,
      headerName: `Project ${i + 1}`,
      width: 200,
      minWidth: 200,
      flex: 0,
      renderCell: (params) => {
        const pid = params.value;
        if (pid === '-') {
          return <span className="text-slate-400 text-lg">-</span>;
        }

        const chip = params.row[`proj${i + 1}Chip`];

        return (
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            height: '100%',
            width: '100%'
          }}>
            <span className="font-semibold text-white text-sm mb-1 block">
              {pid}
            </span>
            {chip}
          </Box>
        );
      },
    })),
  ];

  if (loading) {
    return (
      <section className="min-h-[50vh] flex items-center justify-center">
        <Typography variant="h5">Loading judge allocations…</Typography>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-[50vh] flex items-center justify-center">
        <Typography variant="h6" color="error">{error}</Typography>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-[90rem]">
        <EventTabs value={activeTab} onSelect={selectEvent} events={["impetus", "concepts"]} />
        <h2 className="mb-8 mt-6 text-2xl font-bold tracking-tight sm:text-3xl">Judge allocations: <span className="capitalize">{activeTab}</span></h2>

        <dl className="mb-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-4 xl:grid-cols-7">
          {[
            ['All judges', summary.total],
            ['Online', summary.online],
            ['Offline', summary.offline],
            ['Completed', summary.completed],
            ['Partially done', summary.partial],
            ['Incomplete', summary.incomplete],
            ['Matching the filters', filteredRows.length],
          ].map(([label, value]) => (
            <div key={label} className="bg-tertiary p-5 last:max-xl:col-span-2">
              <dt className="text-sm text-slate-300">{label}</dt>
              <dd className="mt-1 text-3xl font-bold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        {/* Filter Section */}
        <div className="flex flex-wrap gap-4 mb-6 items-center">
          {/* Evaluation Status Filters */}
          <div className="flex flex-wrap gap-3">
            {[['all', 'All judges'], ['completed', 'Completed'], ['partial', 'Partially done'], ['incomplete', 'Incomplete']].map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={filterStatus === key}
                onClick={() => setFilterStatus(key)}
                className={`min-h-[40px] rounded-lg border px-4 text-sm font-medium transition-colors duration-200 ${filterStatus === key ? 'border-orange-100 bg-orange-100 text-primary' : 'border-slate-600 hover:border-light-blue'}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Online/Offline Dropdown Filter */}
          <FormControl sx={{ minWidth: 150, width: { xs: "100%", sm: "auto" } }} size="small">
            <InputLabel sx={{ color: '#cbd5e1' }}>Online Status</InputLabel>
            <Select
              value={filterOnlineStatus}
              onChange={(e) => setFilterOnlineStatus(e.target.value)}
              label="Online Status"
              sx={{
                color: 'white',
                backgroundColor: '#060C1C',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: '#1e293b' },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#334155' },
                '& .MuiSvgIcon-root': { color: '#cbd5e1' }
              }}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="online">Online Only</MenuItem>
              <MenuItem value="offline">Offline Only</MenuItem>
            </Select>
          </FormControl>

          {/* Domain Filter Dropdown */}
          <FormControl sx={{ minWidth: 200, width: { xs: "100%", sm: "auto" } }} size="small">
            <InputLabel sx={{ color: '#cbd5e1' }}>Domain</InputLabel>
            <Select
              value={filterDomain}
              onChange={(e) => setFilterDomain(e.target.value)}
              label="Domain"
              sx={{
                color: 'white',
                backgroundColor: '#060C1C',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: '#1e293b' },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#334155' },
                '& .MuiSvgIcon-root': { color: '#cbd5e1' }
              }}
            >
              {uniqueDomains.map(domain => (
                <MenuItem key={domain} value={domain}>
                  {domain === 'all' ? 'All Domains' : domain}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Slot Filter Dropdown */}
          <FormControl sx={{ minWidth: 200, width: { xs: "100%", sm: "auto" } }} size="small">
            <InputLabel sx={{ color: '#cbd5e1' }}>Slot</InputLabel>
            <Select
              value={filterSlot}
              onChange={(e) => setFilterSlot(e.target.value)}
              label="Slot"
              sx={{
                color: 'white',
                backgroundColor: '#060C1C',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: '#1e293b' },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#334155' },
                '& .MuiSvgIcon-root': { color: '#cbd5e1' }
              }}
            >
              {uniqueSlots.map(slot => (
                <MenuItem key={slot} value={slot}>
                  {slot === 'all' ? 'All Slots' : slot}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Email Search Input */}
          <TextField
            placeholder="Search by email"
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
            size="small"
            sx={{
              minWidth: 250,
              '& .MuiOutlinedInput-root': {
                color: 'white',
                backgroundColor: '#060C1C',
                '& fieldset': { borderColor: '#1e293b' },
                '&:hover fieldset': { borderColor: '#334155' },
              },
              '& .MuiInputLabel-root': { color: '#cbd5e1' },
              '& .MuiInputBase-input::placeholder': { color: '#94a3b8' }
            }}
            inputProps={{ 'aria-label': 'Search by email' }}
          />
        </div>

        {/* DataGrid with fixed row height */}
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-tertiary">
          <div className="overflow-x-auto">
            <DataGrid
              rows={filteredRows}
              columns={columns}
              slots={{ toolbar: GridToolbar }}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              pageSizeOptions={[5, 10, 15, 25, 50]}
              disableRowSelectionOnClick
              rowHeight={80}
              sx={{
                border: 'none',
                minWidth: 'fit-content',

                '& .MuiDataGrid-cell': {
                  color: '#e2e8f0',
                  fontSize: '0.9rem',
                  borderRight: '1px solid #1e293b',
                  padding: '6px 12px',
                  display: 'flex',
                  alignItems: 'center',
                },
                '& .MuiDataGrid-columnHeader': {
                  backgroundColor: '#021720',
                  color: '#cbd5e1',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  borderBottom: '2px solid #334155',
                  borderRight: '1px solid #1e293b',
                },
                '& .MuiDataGrid-row': {
                  borderBottom: '1px solid #060C1C',
                },
                '& .MuiDataGrid-row:hover': {
                  backgroundColor: '#060C1C',
                },
                '& .MuiDataGrid-toolbarContainer': {
                  backgroundColor: '#021720',
                  color: '#e2e8f0',
                  padding: '8px',
                },
                '& .MuiDataGrid-footerContainer': {
                  backgroundColor: '#021720',
                  color: '#e2e8f0',
                  display: 'flex',
                  justifyContent: 'center',
                  minHeight: '52px',
                },
                '& .MuiTablePagination-root': {
                  color: '#e2e8f0',
                  display: 'flex',
                  justifyContent: 'center',
                  width: '100%',
                },
                '& .MuiTablePagination-spacer': {
                  display: 'none',
                },
                '& .MuiTablePagination-toolbar': {
                  justifyContent: 'center',
                  width: '100%',
                },
                '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                  color: '#e2e8f0',
                },
                '& .MuiTablePagination-select': {
                  color: '#e2e8f0',
                },
                '& .MuiTablePagination-actions button': {
                  color: '#e2e8f0',
                },
                '& .MuiTablePagination-actions button:hover': {
                  backgroundColor: '#060C1C',
                  color: '#fff',
                },
                '& .MuiSelect-icon': {
                  color: '#e2e8f0',
                },
                // Ensure consistent height for all rows
                '& .MuiDataGrid-virtualScroller': {
                  minHeight: '400px',
                },
              }}
            />
          </div>
        </div>
    </section>
  );
};

export default AdminViewAllocations;