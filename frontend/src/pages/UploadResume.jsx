import { useState } from "react";
import { useNavigate } from "react-router-dom";

const UploadResume = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const handleStartInterview = () => {
    navigate("/interview");
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload a resume");
      return;
    }
   
    // later:
    // send file to backend using FormData
  };

  return (
    <div className="h-[calc(100vh-72px)] flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-lg rounded-xl p-8 w-[420px]">
        <h2 className="text-2xl font-bold text-blue-600 text-center mb-6">
          Upload Your Resume
        </h2>

        <form onSubmit={handleStartInterview} className="space-y-5">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-md transition"
          >
            Upload & Start Interview
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadResume;
