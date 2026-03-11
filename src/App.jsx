import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import AppLayout from "./layouts/applayout";

import LandingPage from "./pages/landingpage";
import Jobs from "./pages/jobs";
import JobListing from "./pages/job-listing";
import Onboarding from "./pages/onboarding";
import MyJobs from "./pages/my-jobs";
import SavedJob from "./pages/saved-job";
import PostJob from "./pages/post-job";
import Protected from "./components/ui/protected-route";
import { ThemeProvider } from "./components/ui/theme-proveder";

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        { path: "/", element: <LandingPage /> },
        { path: "/jobs/:id", element: <Protected><Jobs /></Protected> },
        { path: "/saved-jobs", element: <Protected><SavedJob /></Protected> },
        { path: "/post-job", element: <Protected><PostJob /></Protected> },
        { path: "/job-listing", element: <Protected><JobListing /></Protected> },
        { path: "/onboarding", element:<Protected><Onboarding /></Protected> },
        { path: "/my-jobs", element: <Protected><MyJobs /></Protected> },
      ],
    },
  ]);

  return(
  <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
  <RouterProvider router={router} />
  </ThemeProvider>
  );
}

export default App;