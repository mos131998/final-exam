import { Outlet, useNavigation } from "react-router";
import Header from "../component/Header";

export default function MainLayout() {
  const { state } = useNavigation();
  return (
    <div>
      <Header />
      {state === "loading" ? <p>loading</p> : <Outlet />}
    </div>
  );
}
