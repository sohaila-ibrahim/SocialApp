/** @format */

import { FiUsers, FiUser, FiCalendar, FiKey, FiAtSign, FiMail } from "react-icons/fi";
import { useForm, type SubmitHandler, type SubmitErrorHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@heroui/react";
import axios from "axios";
import { RotatingLines } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";

const signUpSchema = z
  .object({
    name: z.string().min(3, "Name must be at least 3 characters").max(30, "Name is too long"),
    username: z.string().optional(),
    email: z.email("Invalid email"),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.enum(["male", "female"], { message: "Please select your gender" }),
    password: z
      .string()
      .regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
        "Password must have 8+ chars, uppercase, lowercase, number and special character",
      ),
    rePassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

const fieldClassName =
  "flex items-center gap-3 rounded-xl border bg-slate-50 p-4 focus-within:border-[#70263F] focus-within:bg-white";

function SignUp() {
   const navigate = useNavigate(); 
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onSubmit",
  });

  const onInvalid: SubmitErrorHandler<SignUpFormValues> = (formErrors) => {
    console.log("Validation errors:", formErrors);
    toast.danger("Please fix the errors in the form");
  };

  const myHandleSubmit: SubmitHandler<SignUpFormValues> = async (values) => {
    console.log("Submit called", values);

    const { username, ...rest } = values;
    const payload = username?.trim() ? { ...rest, username: username.trim() } : rest;

    try {
      const { data } = await axios.post("https://route-posts.routemisr.com/users/signup", payload);

      console.log("Signup response:", data);
      toast.success(`Welcome ${values.name} ,Your account was created`);

      // replace: true so the back button doesn't return to the login page
      setTimeout(() => navigate("/login", { replace: true }), 2000);
    } catch (error) {

      if (axios.isAxiosError(error)) {
        console.log("Signup error:", error.response?.status, error.response?.data);
        toast.danger(error.response?.data?.message ?? "Something went wrong");

      } else {
        console.log(error);
        toast.danger("Something went wrong");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(myHandleSubmit, onInvalid)} className='flex flex-col gap-4 pt-4'>
      {/* Full name */}
      <div>
        <label htmlFor='fullName' className={fieldClassName}>
          <FiUser className='text-slate-400' />
          <input
            id='fullName'
            type='text'
            placeholder='Full name'
            className='w-full bg-transparent outline-none'
            {...register("name")}
          />
        </label>
        {errors.name && <p className='text-red-600 text-sm mt-1'>{errors.name.message}</p>}
      </div>

      {/* Username */}
      <div>
        <label htmlFor='userName' className={fieldClassName}>
          <FiAtSign className='text-slate-400' />
          <input
            id='userName'
            type='text'
            placeholder='Username (optional)'
            className='w-full bg-transparent outline-none'
            {...register("username")}
          />
        </label>
      </div>

      {/* Email */}
      <div>
        <label htmlFor='email' className={fieldClassName}>
          <FiMail className='text-slate-400' />
          <input
            id='email'
            type='email'
            placeholder='Email address'
            className='w-full bg-transparent outline-none'
            {...register("email")}
          />
        </label>
        {errors.email && <p className='text-red-600 text-sm mt-1'>{errors.email.message}</p>}
      </div>

      {/* Gender */}
      <div>
        <label htmlFor='gender' className={fieldClassName}>
          <FiUsers className='text-slate-400' />
          <select id='gender' defaultValue='' className='w-full bg-transparent outline-none' {...register("gender")}>
            <option value='' disabled>
              Select gender
            </option>
            <option value='male'>Male</option>
            <option value='female'>Female</option>
          </select>
        </label>
        {errors.gender && <p className='text-red-600 text-sm mt-1'>{errors.gender.message}</p>}
      </div>

      {/* Date of birth */}
      <div>
        <label htmlFor='dateOfBirth' className={fieldClassName}>
          <FiCalendar className='text-slate-400' />
          <input
            id='dateOfBirth'
            type='date'
            className='w-full bg-transparent outline-none'
            {...register("dateOfBirth")}
          />
        </label>
        {errors.dateOfBirth && <p className='text-red-600 text-sm mt-1'>{errors.dateOfBirth.message}</p>}
      </div>

      {/* Password */}
      <div>
        <label htmlFor='password' className={fieldClassName}>
          <FiKey className='text-slate-400' />
          <input
            id='password'
            type='password'
            placeholder='Password'
            className='w-full bg-transparent outline-none'
            {...register("password")}
          />
        </label>
        {errors.password && <p className='text-red-600 text-sm mt-1'>{errors.password.message}</p>}
      </div>

      {/* Confirm password */}
      <div>
        <label htmlFor='rePassword' className={fieldClassName}>
          <FiKey className='text-slate-400' />
          <input
            id='rePassword'
            type='password'
            placeholder='Confirm password'
            className='w-full bg-transparent outline-none'
            {...register("rePassword")}
          />
        </label>
        {errors.rePassword && <p className='text-red-600 text-sm mt-1'>{errors.rePassword.message}</p>}
      </div>

      <button
        className='text-white w-full py-4 bg-[#70263F] font-bold rounded-full justify-center mt-2 disabled:opacity-60 disabled:cursor-not-allowed'
        type='submit'
        disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <RotatingLines
              visible={true}
              height='24'
              width='24'
              strokeColor='white'
              strokeWidth='5'
              animationDuration='0.75'
              ariaLabel='rotating-lines-loading'
              wrapperClass='ml-4'
            />
            Please wait
          </>
        ) : (
          "Create New Account"
        )}
      </button>
    </form>
  );
}

export default SignUp;
