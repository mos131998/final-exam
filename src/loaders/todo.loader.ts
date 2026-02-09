import type { LoaderFunction } from "react-router"
import { axiosInstance } from "../config/axios"




export const loadTodos: LoaderFunction = async () => {
    const res = await axiosInstance.get('/todos')
    return res.data.todos
}
