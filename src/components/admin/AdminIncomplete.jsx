import { useEffect, useState } from 'react'
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useParams } from 'react-router-dom';
import EventTabs from './EventTabs';
import ProjectDetailsModal from './modals/ProjectDetailsModal';
import TeamDetailsModal from './modals/TeamDetailsModal';
import CollegeDetailsModal from './modals/CollegeDetailsModal';
import { useGetIncompleteRegistrationsQuery, } from '../../app/services/adminAPI';
import { toast } from 'react-toastify';

const AdminIncomplete = () => {
  const { event_name } = useParams();
  const [rows, setRows] = useState([]);
  const { isFetching, isSuccess, data, error, isError } = useGetIncompleteRegistrationsQuery(event_name);

  useEffect(() => {
    if(isSuccess){
      const tempRows = data.map((row, index) => ({
        id: index + 1,
        ticket: row?.ticket,
        projectDetails: row?.step_1,
        teamDetails: Array.isArray(row?.step_2) ? row?.step_2 : [],
        collegeDetails: row?.step_3,
        date: new Date(row?.date).toLocaleDateString('en-IN'),
      }))
      setRows(tempRows);
    }
    else if(isError){
      console.error(error);
      toast.error(error?.data?.message || error?.message || 'Unable to load the data. Please try again.');
    }
  }, [isSuccess, data, error, isError])

  return (
    <section className='w-full max-w-7xl mx-auto flex flex-col gap-6'>
      <EventTabs base="/admin/incomplete-registrations" />
      <h2 className='text-2xl font-bold tracking-tight sm:text-3xl'>Incomplete {event_name[0].toUpperCase() + event_name.slice(1)} registrations</h2>
      <div style={{ height: '500px', width: '100%' }}>
        <DataGrid rows={rows} columns={columns} loading={isFetching} slots={{ toolbar: GridToolbar, noRowsOverlay: CustomNoResultsOverlay }} initialState={{pagination: { paginationModel: { pageSize: 25 }}}} pageSizeOptions={[25, 50, 100, { value: -1, label: 'All' }]} disableRowSelectionOnClick />
      </div>
    </section>
  )
}

export default AdminIncomplete

const columns = [
  { field: 'ticket', headerName: 'Ticket', minWidth: 150, flex: 1 },
  {
    field: 'date', 
    headerName: 'Date', 
    minWidth: 150,
    flex: 1 
  },
  { 
    field: 'projectDetails', 
    headerName: 'Project Details', 
    minWidth: 150, 
    flex: 1,
    sortable: false,
    renderCell: (params) => (
      <ProjectDetailsModal data={params?.row?.projectDetails} />
    ),
    valueGetter: (params) => {
      return `${JSON.stringify(params)}`;
    },
  },
  { 
    field: 'teamDetails', 
    headerName: 'Team Details', 
    minWidth: 150, 
    flex: 1,
    sortable: false,
    renderCell: (params) => (
      <TeamDetailsModal data={params?.row?.teamDetails} />
    ),
    valueGetter: (params) => {
      return `${JSON.stringify(params)}`;
    },
  },
  { 
    field: 'collegeDetails', 
    headerName: 'College Details', 
    minWidth: 150, 
    flex: 1,
    sortable: false,
    renderCell: (params) => (
      <CollegeDetailsModal data={params?.row?.collegeDetails} />
    ),
    valueGetter: (params) => {
      return `${JSON.stringify(params)}`;
    },
  },
];

const CustomNoResultsOverlay = () => {
  return <p className='h-full flex justify-center items-center text-slate-300'>There are no entries to display.</p>
}