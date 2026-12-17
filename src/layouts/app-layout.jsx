import Header from "@/components/header";
import {Outlet} from "react-router-dom";
export default function AppLayout() {
  return <div className="site-wrap"><Header/><main className="site-main"><Outlet/></main><footer><strong>trimrr.</strong><span>URL shortener &amp; link analytics</span></footer></div>;
}
