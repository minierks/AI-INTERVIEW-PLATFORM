
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthContainer from "./pages/AuthContainer";
import Interview from "./pages/Interview";
import LandingPage from "./pages/LandingPage";
import PublicLayout from "./layout/PublicLayout";
import UploadResume from "./pages/UploadResume";
import PrivateLayout from "./layout/PrivateLayout";

function App() {
  return (
     
      <Routes >
        <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<AuthContainer defaultMode="Login" />} />
            <Route path="/signup" element={<AuthContainer defaultMode="Signup" />} />
        </Route>
        <Route element={<PrivateLayout />}>
            <Route path="/uploadresume" element={<UploadResume />} />
            <Route path="/interview" element={<Interview />} />
        </Route>
      </Routes>
  );
}

export default App;





