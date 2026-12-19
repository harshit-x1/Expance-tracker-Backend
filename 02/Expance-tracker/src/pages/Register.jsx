import { nanoid } from 'nanoid'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useDispatch } from "react-redux";
import { RegisterUser } from '../store/actions/UsersActions';
const Register = () => {
  const Navigate = useNavigate()
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const Registerhandler = (data) => {
    data.id = nanoid();
    data.isAdmin = false;
    data.transactions = []
    dispatch(RegisterUser(data));
    Navigate('/login');
    toast('Register Successfully');

  }


  return (
    <div
      className='flex justify-center items-center bg-black p-2 pt-20'>
      <form onSubmit={handleSubmit(Registerhandler)}
        className='bg-gray-300 flex-col  flex justify-center py-4 w-90 px-8 min-h-100 rounded items-start'>

        <h1 className='text-black mb-2'>Enter Your Username:</h1>

        <input
          {...register('username', { required: "Username is required" })}
          className='outline-none rounded mb-1 text-black w-full p-2 border'
          type="text" placeholder='Username' />
        {errors.username && <small className='text-red-500 text-sm mb-1'
        >{errors.username.message}</small>}


        <h1 className='text-black mb-2'>Enter Your Email:</h1>

        <input
          {...register('email', {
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

        {errors.password && (<p className="text-red-500 text-sm mb-1">{errors.password.message}</p>)}

        <button type='submit'
          className='bg-blue-800 w-full py-2 mt-2 hover:scale-98 transition-all ease-in duration-300 cursor-pointer'>
          Register User
        </button>
        <h3 className='text-black flex gap-1 mt-3'>
          Alreday have an acc?
          <Link className='text-blue-500' to='/login'>
            Login
          </Link>
        </h3>
      </form>
    </div>
  )
}

export default Register