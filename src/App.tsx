import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import About from "./pages/About";
import Programmes from "./pages/Programmes";
import Projects from "./pages/Projects";
import News from "./pages/News";
import GetInvolved from "./pages/GetInvolved";
import Contact from "./pages/Contact";
import { NotFound, Privacy, Terms, Transparency } from "./pages/Legal";

const titles: Record<string, string> = {
  "/": "Beyond Aid Empowerment Foundation — Championing for humanity",
  "/about": "About Us",
  "/programmes": "Our Programmes",
  "/projects": "Projects & Impact",
  "/news": "News & Stories",
  "/get-involved": "Get Involved",
  "/contact": "Contact Us",
  "/transparency": "Transparency & Accountability",
  "/admin": "Content editor",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Use",
};

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const t = titles[pathname] ?? "Page not found";
    document.title = pathname === "/" ? t : `${t} | Beyond Aid Empowerment Foundation`;
  }, [pathname]);
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="programmes" element={<Programmes />} />
        <Route path="projects" element={<Projects />} />
        <Route path="news" element={<News />} />
        <Route path="get-involved" element={<GetInvolved />} />
        <Route path="contact" element={<Contact />} />
        <Route path="transparency" element={<Transparency />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*"element={<NotFound />} />
      </Route>
    </Routes>
  );
}
