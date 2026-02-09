import { Link } from "react-router";
import { useAuthStore } from "../store/use.store";

export default function Header() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const user = useAuthStore((state) => state.user);
  console.log(user, "header user");

  return (
    <header className=" w-full flex justify-between  ">
      <div className="text-blue-700 ">
        <nav>
          <Link to="/">Healthcare System</Link>
        </nav>
      </div>

      {isAuthenticated ? (
        <div>
          <div>
            <span className="text-sm text-blue-400 space-x-4 px-4 py-2">
              hi
            </span>

            <button onClick={clearAuth}>Logout</button>
          </div>
        </div>
      ) : (
        <nav className="gap-2">
          <Link
            to="/auth/login"
            className="px-4 py-2 bg-amber-700 hover:bg-amber-500 rounded-md "
          >
            ล็อคอินด้วยนะเตง
          </Link>
          <Link
            to="/auth/register"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition "
          >
            สมัครซะ!!!!!!
          </Link>
        </nav>
      )}
    </header>
  );
}
