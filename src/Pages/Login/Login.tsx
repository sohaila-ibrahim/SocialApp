/** @format */

import { FiUser, FiKey } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useForm, type SubmitHandler, type SubmitErrorHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@heroui/react";
import axios from "axios";
import { RotatingLines } from "react-loader-spinner";
import { signin } from "../../api/auth";
import { setToken } from "../../api/token";

// Rules for the form: both fields are required
const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Email or username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

// Shared style for both input wrappers (turns red when the field is invalid)
const fieldClassName =
  "flex items-center gap-3 rounded-xl border bg-slate-50 p-4 focus-within:border-[#70263F] focus-within:bg-white has-[[aria-invalid=true]]:border-red-500";

function Login() {
  // Lets us move to another page after logging in
  const navigate = useNavigate();

  // Set up the form and connect it to our zod rules
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  // Runs when the form has errors: show the first error message
  const onInvalid: SubmitErrorHandler<LoginFormValues> = (formErrors) => {
    const firstError = Object.values(formErrors)[0];
    toast.danger(firstError?.message ?? "Please fix the errors");
  };

  // Runs when the form is valid: send the data to the API
  const myHandleSubmit: SubmitHandler<LoginFormValues> = async ({ identifier, password }) => {
    // If it has "@" it's an email, otherwise it's a username
    const payload = identifier.includes("@") ? { email: identifier, password } : { username: identifier, password };

    try {
      const { data } = await signin(payload);

      // Save the token so we can use it in later requests
      const token = data?.data?.token;
      if (!token) {
        toast.danger("Login failed");
        return;
      }
      setToken(token);

      // Show the API's message, or a default one if it doesn't send any
      toast.success(data?.message ?? "Logged in successfully");

      // Wait 1 second, then go to the home page
      setTimeout(() => navigate("/home", { replace: true }), 1000);
    } catch (error) {
      // Show the API's error message, or a default one
      toast.danger(
        axios.isAxiosError(error) ? (error.response?.data?.message ?? "Something went wrong") : "Something went wrong",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(myHandleSubmit, onInvalid)} className='flex flex-col gap-4 pt-4'>
      {/* Email or username */}
      <div>
        <label htmlFor='identifier' className={fieldClassName}>
          <FiUser className='text-slate-400' />
          <input
            id='identifier'
            autoComplete='username'
            type='text'
            placeholder='Email or username'
            className='w-full bg-transparent outline-none'
            aria-invalid={!!errors.identifier}
            {...register("identifier")}
          />
        </label>
        {errors.identifier && <p className='text-red-600 text-sm mt-1'>{errors.identifier.message}</p>}
      </div>

      {/* Password */}
      <div>
        <label htmlFor='loginPassword' className={fieldClassName}>
          <FiKey className='text-slate-400' />
          <input
            id='loginPassword'
            autoComplete='current-password'
            type='password'
            placeholder='Password'
            className='w-full bg-transparent outline-none'
            aria-invalid={!!errors.password}
            {...register("password")}
          />
        </label>
        {errors.password && <p className='text-red-600 text-sm mt-1'>{errors.password.message}</p>}
      </div>

      {/* Submit button: shows a spinner while the request is running */}
      <button
        className='text-white w-full h-14 bg-[#70263F] font-bold rounded-full mt-2 flex items-center justify-center gap-4 disabled:opacity-60 disabled:cursor-not-allowed'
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
            />
            Please wait
          </>
        ) : (
          "Log In"
        )}
      </button>

      {/* TODO: link this to a real forgot-password page later */}
      <a href='#' className='text-center text-[#70263F] text-sm'>
        Forgot password?
      </a>
    </form>
  );
}

export default Login;
