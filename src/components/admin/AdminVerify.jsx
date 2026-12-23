import { useEffect, useState } from 'react'
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useParams } from 'react-router-dom';
import EventTabs from './EventTabs';
import { Button } from '@mui/material';
import ProjectDetailsModal from './modals/ProjectDetailsModal';
import TeamDetailsModal from './modals/TeamDetailsModal';
import CollegeDetailsModal from './modals/CollegeDetailsModal';
import { paymentScreenshotColumn } from './modals/ImageModal';
import { useGetPendingVerificationsQuery, useProcessPaymentVerificationMutation } from '../../app/services/adminAPI';
import { toast } from 'react-toastify';

const AdminVerify = () => {
  const { event_name } = useParams();
  const [rows, setRows] = useState([]);
  const { isFetching, isSuccess, data, isError, error }= useGetPendingVerificationsQuery(event_name);

  useEffect(() => {
    if(isSuccess){
      const tempRows = data.map((row, index) => ({
        id: index + 1,
        ticket: row?.ticket,
        paymentId: row?.payment_id,
        projectDetails: row?.step_1,
        teamDetails: row?.step_2,
        collegeDetails: row?.step_3,
        date: new Date(row?.date).toLocaleDateString('en-IN'),
      }))
      setRows(tempRows);
    }
    else if(isError){
      console.error(error);
      toast.error(error?.data?.message || error?.message || 'Unable to load the data. Please try again.');
    }
  }, [isSuccess, isError, error, data])

  return (
    <section className='w-full max-w-7xl mx-auto flex flex-col gap-6'>
      <EventTabs base="/admin/verify" />
      <h2 className='text-2xl font-bold tracking-tight sm:text-3xl'>Verify {event_name[0].toUpperCase() + event_name.slice(1)} registrations</h2>
      <div style={{ height: '500px', width: '100%' }}>
        <DataGrid rows={rows} columns={columns} loading={isFetching} slots={{ toolbar: GridToolbar, noRowsOverlay: CustomNoResultsOverlay }} initialState={{pagination: { paginationModel: { pageSize: 25 }}}} pageSizeOptions={[25, 50, 100, { value: -1, label: 'All' }]} disableRowSelectionOnClick />
      </div>
    </section>
  )
}

export default AdminVerify

const columns = [
  { field: 'ticket', headerName: 'Ticket', minWidth: 150, flex: 1 },
  { 
    field: 'paymentId', 
    headerName: 'Payment ID', 
    minWidth: 150, 
    flex: 1 
  },
  paymentScreenshotColumn('ticket'),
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
  { 
    field: 'processVerification', 
    headerName: 'Verify', 
    minWidth: 150, 
    flex: 1,
    sortable: false,
    filterable: false,
    renderCell: (params) => (
      <VerifyTicket data={params} />
    ),
    valueGetter: () => {
      return `N/A`;
    },
  },
];

const CustomNoResultsOverlay = () => {
  return <p className='h-full flex justify-center items-center text-slate-300'>There are no entries to display.</p>
}

const VerifyTicket = ({data}) => {
  const [ processVerification ] = useProcessPaymentVerificationMutation();
  const { event_name } = useParams();
  const row = data.row;

  const handleVerification = async (e) => {
    e.preventDefault();
    data.api.setLoading(() => true);
    try {
      await processVerification({data: { ticket: row?.ticket }, event_name}).unwrap();
      data.api.updateRows([{ id: row.id, _action: 'delete' }]);
      toast.success('Registration verified. The team has been notified by email.')
    } catch (error) {
      console.error(error);
      toast.error(error?.data?.message || error?.message || 'Unable to verify the registration. Please try again.');     
    }
    data.api.setLoading(() => false);
  }

  return (
    <Button variant='outlined' sx={{borderRadius: '8px'}} onClick={handleVerification}>Verify</Button>
  )
}
