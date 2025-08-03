import React from 'react'
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const Login = ({setToggle, usersData}) => {
 const {
     register,
     handleSubmit,
    reset,
     formState: { errors},
     } = useForm();
     
    function handleLoginForm(data) {
       const user = usersData.find((val)=> val.email === data.email && val.password === data.password)
       console.log("Logged in user",user);
       
        if (user) {
            toast.success("User loggedIn successful")
        } else {
            toast.error("Invalid Cridential")
      }
      reset()
    }
   return (
       <div className="w-full h-screen flex flex-col gap-4 items-center justify-center">
           <h1 className='text-3xl font-bold' >Login</h1>
       <form
         onSubmit={handleSubmit(handleLoginForm)}
         className="flex flex-col gap-2 "
       >
         <input {...register("email")} type="email" placeholder="Email" />
         {errors?.email && <p className="text-red-500">Email is required</p>}
         <input
           {...register("password")}
           type="password"
           placeholder="Password"
         />
         {errors?.password && (
           <p className="text-red-500">Password is required</p>
         )}
         <input className='bg-blue-500' type="submit" value={"Login"} />
       </form>
       <p>
         Create a new Account{" "}
         <span
           onClick={() => {
             setToggle((prev) => !prev);
           }}
           className="text-blue-500"
         >
           Register here
         </span>
       </p>
     </div>
   );
 }

export default Login