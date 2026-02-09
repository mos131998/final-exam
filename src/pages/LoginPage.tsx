import { useNavigate } from "react-router";
import { useAuthStore } from "../store/use.store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { loginSchema } from "../schemas/auth.schema";
import { axiosInstance } from "../config/axios";
import { toast } from "sonner";
import { AxiosError } from "axios";
import FieldInput from "../component/FieldInput";

export default function LoginPage() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();
  const {
    setError,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: loginSchema) => {
    try {
      const res = await axiosInstance.post("/auth/login", data);

      const user = res.data.data.user;
      const accessToken = res.data.data.token;
      setAuth(user, accessToken);

      toast.success(res.data.message);
      navigate("/");
    } catch (error) {
      if (error instanceof AxiosError) {
        const message = error.response?.data?.message;
        toast.error(message);
        setError("username", { message });
        return;
      }
      toast.error("login error");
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

          <button className="bg-indigo-400 hover:bg-indigo-800 text-white">
            {isSubmitting ? "loading ... " : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
