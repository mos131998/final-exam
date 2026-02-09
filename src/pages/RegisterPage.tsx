import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterSchema } from "../schemas/auth.schema";

import { AxiosError } from "axios";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import FieldInput from "../component/FieldInput";
import { axiosInstance } from "../config/axios";

export default function RegisterPage() {
  const navigate = useNavigate();
  const {
    setError,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
      role: "DOCTOR",
    },
  });

  const onSubmit = async (data: RegisterSchema) => {
    console.log("data", data);
    try {
      await axiosInstance.post("/auth/register", data);

      toast.success("register success");
      navigate("/auth/login");
    } catch (error) {
      console.log("error", error);
      if (error instanceof AxiosError) {
        // error.response?.status === 409
        const message = error.response?.data?.message;
        toast.error(message);
        setError("username", { message });
        return;
      }
      toast.error("register error");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-gray-200 ">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldInput
            label="Username"
            error={errors.username?.message}
            {...register("username")}
          />
          <FieldInput
            label="Password"
            error={errors.password?.message}
            {...register("password")}
          />
          <select {...register("role", { required: true })}>
            <option value="DOCTOR">doctor</option>
            <option value="PATIENT">patient</option>
          </select>
          <button className="bg-fuchsia-600 hover:bg-fuchsia-400 text-white px-3 py-1.5">
            {isSubmitting ? "loading ... " : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
