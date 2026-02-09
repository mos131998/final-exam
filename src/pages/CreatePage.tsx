import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { AxiosError } from "axios";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import FieldInput from "../component/FieldInput";
import { axiosInstance } from "../config/axios";
import { CreateSchema } from "../schemas/selec.schema";

export default function RegisterPage() {
  const navigate = useNavigate();
  const {
    setError,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(CreateSchema),
    defaultValues: {
      Type: "",
      value: "",
      unit: "",
    },
  });

  const onSubmit = async (data: CreateSchema) => {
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
        setError("Type", { message });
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
            label="type"
            error={errors.Type?.message}
            {...register("Type")}
          />
          <FieldInput
            label="Value"
            error={errors.Value?.message}
            {...register("Value")}
          />
          <FieldInput
            label="Unit"
            error={errors.Unit?.message}
            {...register("Unit")}
          />
        </form>
      </div>
    </div>
  );
}
