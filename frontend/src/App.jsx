import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import { Spinner } from "./components/ui/States.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const Donate = lazy(() => import("./pages/Donate.jsx"));
const Volunteer = lazy(() => import("./pages/Volunteer.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Stories = lazy(() => import("./pages/Stories.jsx"));
const Transparency = lazy(() => import("./pages/Transparency.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const FAQ = lazy(() => import("./pages/FAQ.jsx"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard.jsx"));

export default function App() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-care-50"><Spinner label="Loading page" /></div>}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/about" element={<About />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/transparency" element={<Transparency />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
