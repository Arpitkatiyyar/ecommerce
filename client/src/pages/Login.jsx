import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import FormField from '../components/FormField';
import { getErrorMessage } from '../utils/errorMessage';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const user = await login(data);
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="page-shell flex min-h-[calc(100vh-10rem)] items-center py-12">
      <div className="mx-auto grid w-full max-w-5xl gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl lg:grid-cols-[0.95fr_1.05fr] lg:p-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-brand-500/20 via-emerald-500/10 to-orange-400/10 p-8">
          <span className="badge bg-white/10 text-white">Welcome back</span>
          <h1 className="mt-6 text-4xl font-black text-white">Login to manage your shopping journey.</h1>
          <p className="mt-4 text-slate-300">
            Access your cart, checkout, order tracking, and the admin console with a single secure account.
          </p>
          <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/60 p-5 text-sm text-slate-300">
            <p className="font-semibold text-white">Admin credentials for demo:</p>
            <p className="mt-2">admin@example.com</p>
            <p>Admin@123</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-[2rem] bg-slate-950/50 p-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Sign in</h2>
            <p className="mt-1 text-sm text-slate-400">Enter your account details to continue.</p>
          </div>
          <FormField label="Email" error={errors.email?.message}>
            <input className="input-field" type="email" {...register('email', { required: 'Email is required' })} />
          </FormField>
          <FormField label="Password" error={errors.password?.message}>
            <input className="input-field" type="password" {...register('password', { required: 'Password is required' })} />
          </FormField>
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {isSubmitting ? 'Signing in...' : 'Login'}
          </button>
          <p className="text-center text-sm text-slate-400">
            New here?{' '}
            <Link to="/register" className="font-semibold text-brand-300 hover:text-brand-200">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
