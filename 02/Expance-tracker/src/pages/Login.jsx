import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { LoginUser } from '../store/actions/UsersActions';
import { toast } from 'react-toastify';
const Login = () => {
  const dispatch = useDispatch();
  const nevigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm();
  const Loginhandler = async (data) => {
    const success = await dispatch(LoginUser(data))
    if (success) {
      toast.success("Login successful!");
      nevigate('/profile');
    } else {
      toast.error("Email or password is incorrect!");
    }
  }

  return (
    <div
      className='flex justify-center pt-20 p-2 items-center'>
      <form onSubmit={handleSubmit(Loginhandler)}
        className='bg-gray-300 flex-col  flex justify-center w-90 px-8 h-90 rounded items-start'>

        <h1 className='text-black mb-2'>Enter Your Email:</h1>

        <input {...register('email', {
          required: "Email is required"
        })}
          className='outline-none rounded mb-1 text-black w-full p-2 border'
          type="email" placeholder='Email' />
        {errors.email && <p className='text-red-500 text-sm mb-1'
        >{errors.email.message}</p>}


        <h1 className='text-black mb-2'>Enter Your Password:</h1>

        <input {...register('password', {
          required: "Password is required",
          minLength: { value: 6, message: "Password must be at least 6 characters" }
        })}
          className='outline-none rounded mb-1 text-black w-full p-2 border'
          type="password" placeholder='Password' />
        {errors.password && (<p className="text-red-500 text-sm mb-2">{errors.password.message}</p>)}

        <button type='submit'
          className='bg-black w-full py-2 hover:scale-98 transition-all mt-2 ease-in duration-300 cursor-pointer'>
          Login User
        </button>
        <h3 className='text-black flex gap-1 mt-3'>
          Don't have an acc?
          <Link className='text-blue-500' to='/register'>
            Register
          </Link>
        </h3>
      </form>
    </div>
  )
}

export default Login