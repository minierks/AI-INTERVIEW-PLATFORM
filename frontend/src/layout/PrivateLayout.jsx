import NavbarPrivate from "../components/NavbarPrivate";
import { Outlet } from "react-router-dom";

const PrivateLayout = () => {
  return (
    <>
      <NavbarPrivate />
      <main className="min-h-screen bg-gray-50">
        <Outlet />
      </main>
    </>
  );
};

export default PrivateLayout;
