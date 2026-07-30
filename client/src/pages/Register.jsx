import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import FormField from '../components/FormField';
import { getErrorMessage } from '../utils/errorMessage';

const Register = () => {
  const { register: signUp } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await signUp(data);
      navigate('/');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="page-shell flex min-h-[calc(100vh-10rem)] items-center py-12">
      <div className="mx-auto grid w-full max-w-5xl gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl lg:grid-cols-[1fr_0.95fr] lg:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 rounded-[2rem] bg-slate-950/50 p-6 order-2 lg:order-1">
          <div>
            <h2 className="text-2xl font-bold text-white">Create account</h2>
            <p className="mt-1 text-sm text-slate-400">Join the store to start shopping and tracking orders.</p>
          </div>
          <FormField label="Full Name" error={errors.name?.message}>
            <input className="input-field" {...register('name', { required: 'Name is required' })} />
          </FormField>
          <FormField label="Email" error={errors.email?.message}>
            <input className="input-field" type="email" {...register('email', { required: 'Email is required' })} />
          </FormField>
          <FormField label="Password" error={errors.password?.message}>
            <input
              className="input-field"
              type="password"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters long' },
              })}
            />
          </FormField>
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {isSubmitting ? 'Creating account...' : 'Register'}
          </button>
          <p className="text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-300 hover:text-brand-200">
              Login here
            </Link>
          </p>
        </form>

        <div className="order-1 rounded-[2rem] bg-gradient-to-br from-orange-400/15 via-brand-500/15 to-sky-500/10 p-8 lg:order-2">
          <span className="badge bg-white/10 text-white">Secure onboarding</span>
          <h1 className="mt-6 text-4xl font-black text-white">Register once, shop everywhere.</h1>
          <p className="mt-4 text-slate-300">
            Secure JWT authentication, hashed passwords, protected routes, and role-based access for both users and admins.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              'Browse and filter products',
              'Track your orders',
              'Manage cart and checkout',
              'Access the admin dashboard',
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
