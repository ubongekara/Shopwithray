import { Outlet } from "react-router-dom";
import Nav from "../components/nav";
import Footer from "../components/footer";

export default function StorefrontLayout() {
  return <>
    <Nav />
    <Outlet />
    <Footer />
  </>;
}
