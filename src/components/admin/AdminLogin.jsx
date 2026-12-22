import { useState } from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import FormButton from '../forms/FormButton';
import { useProcessLoginMutation } from '../../app/services/authAPI';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setLogin } from '../../app/features/auth/authSlice';


const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [ processLogin, { isLoading } ] = useProcessLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await processLogin({ username, password }).unwrap();
      dispatch(setLogin({ username: '', roles: data.roles, isAuthenticated: true, jids: data?.jids }));
       window.sessionStorage.setItem(
    "judge_data",
    JSON.stringify({ jids: data?.jids })
  );
      toast.success("You are now signed in.");
    data?.jids?.length ? navigate('/judge') : navigate('/admin');
    } catch (error) {
      console.error(error);
      toast.error(error?.data?.message || error?.message || 'Unable to sign in. Please try again.');
    }
  }

  return (
    <section className='flex min-h-[85vh] w-full items-center justify-center px-4 pb-20 pt-28'>
      <div className="panel w-full max-w-md">
        <form
          className="grid w-full gap-6 p-6 sm:p-10"
          onSubmit={handleAdminSubmit}
          autoComplete='on'
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
            <p className="mt-2 text-slate-300">For InC administrators and judges.</p>
          </div>
          
          <div>
            <Label htmlFor="username" required>Username</Label>
            <Input
              name="username"
              id="username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              placeholder="Enter username"
            />
          </div>

          <div>
            <Label htmlFor="password" required>Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter password"
            />
          </div>

          <FormButton loading={isLoading} className="w-full" text="Sign in" />
        </form>
      </div>
    </section>
  )
}

export default AdminLogin