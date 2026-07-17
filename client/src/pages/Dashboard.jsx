import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import UserCard from "../components/UserCard";
import StorageCard from "../components/StorageCard";
import SearchBar from "../components/SearchBar";
import UploadCard from "../components/UploadCard";
import FileCard from "../components/FileCard";
import { toast } from "react-toastify";

function Dashboard() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [user] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
});

const [storageUsed] = useState(0);

  const token = localStorage.getItem("token");

  

  // Fetch Files
  const fetchFiles = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/files",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFiles(response.data);
      
    } catch (error) {
      console.error("Error fetching files:", error);
    }
  };

  

  useEffect(() => {

  const loadFiles = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/files",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("FILES FROM SERVER:", response.data);

      setFiles(response.data);

    } catch (error) {

      console.error(
        "FILE FETCH ERROR:",
        error.response?.data || error.message
      );

    }

  };


  loadFiles();

}, []);
  

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // Upload File
  const handleUpload = async () => {

  if (!selectedFile) {
    toast.warning("Please choose a file.");
    return;
  }

  const formData = new FormData();
  formData.append("file", selectedFile);

  try {

    setUploading(true);

    await axios.post(
      "http://localhost:5000/upload",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setSelectedFile(null);

    fetchFiles();

    toast.success("File uploaded successfully!");

  } catch (error) {

    toast.error(
      error.response?.data?.message || "Upload failed"
    );

  } finally {

    setUploading(false);

  }

};

  // Download File
  const handleDownload = (id, filename) => {
    axios({
      url: `http://localhost:5000/download/${id}`,
      method: "GET",
      responseType: "blob",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        const url = window.URL.createObjectURL(
          new Blob([response.data])
        );

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", filename);

        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Download failed");
      });
  };

  // Delete File
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchFiles();

      toast.success("File deleted successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  // Search
  const filteredFiles = files.filter((file) =>
    file.filename.toLowerCase().includes(search.toLowerCase())
  );

  console.log("FILTERED FILES:", filteredFiles);

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar
  userName={user?.name || "User"}
  onLogout={handleLogout}
/>

      <div className="max-w-7xl mx-auto p-8">

        <div className="grid md:grid-cols-2 gap-6">
          <UserCard
  name={user?.name || "User"}
  email={user?.email || ""}
  filesCount={files.length}
  storageUsed={storageUsed}
/>

          <StorageCard
  used={Number(storageUsed)}
  total={100}
/>
        </div>

        <SearchBar
          search={search}
          setSearch={setSearch} 
        />

        <UploadCard
  selectedFile={selectedFile}
  setSelectedFile={setSelectedFile}
  handleUpload={handleUpload}
  uploading={uploading}
/>

        <div className="mt-10">
          <h2 className="text-2xl font-bold text-white mb-6">
            📁 Your Files
          </h2>

          {filteredFiles.length === 0 ? (
            <div className="bg-slate-800 rounded-xl p-8 text-center text-slate-400">
              No files found.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFiles.map((file) => (
                <FileCard
                  key={file.id}
                  file={file}
                  onDownload={handleDownload}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;