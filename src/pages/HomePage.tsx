import { Link, useLoaderData, useRevalidator } from "react-router";
import { TodoSchema } from "../schemas/todo.schema";
import { useAuthStore } from "../store/use.store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { axiosInstance } from "../config/axios";
import { toast } from "sonner";

export type Todo = { id: number } & TodoSchema;
export default function HomePage() {
  const todos = useLoaderData<Todo[]>();
  const revalidator = useRevalidator();
  const user = useAuthStore((state) => state.user);

  const {
    formState: { errors, isSubmitting },

    setValue,
  } = useForm({
    resolver: zodResolver(TodoSchema),
    defaultValues: {
      completed: false,
      HealthRecords: "",
      id: user?.id,
    },
  });

  const onSubmit = async (data: TodoSchema) => {
    try {
      setValue("HealthRecords", "");
      await axiosInstance.post("/todos", data);
      toast.success("create todo successfully");
      revalidator.revalidate();
    } catch (error) {
      console.log("error", error);
      toast.error("Failed to create todo");
    }
  };

  const onDelete = async (id: number) => {
    try {
      await axiosInstance.delete(`/todos/${id}`);
    } catch (error) {
      console.log("error", error);
      toast.error("Failed to delete");
    }
  };
  return (
    <div>
      <div>
        <h1 className="flex justify-between">
          health Records
          <a
            href="RecordCreate"
            className="bg-emerald-800 hover:bg-emerald-950 text-white px-4 py-2 rounded-md text-sm font-bold"
          >
            สร้างใหม่
          </a>
        </h1>
      </div>
    </div>
  );
}
