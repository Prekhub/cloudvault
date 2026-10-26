import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import UserCard from "../components/UserCard";
import StorageCard from "../components/StorageCard";
import SearchBar from "../components/SearchBar";
import UploadCard from "../components/UploadCard";
import FileCard from "../components/FileCard";

function Dashboard() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // Storage Used
  const storageUsed =
    files.reduce((total, file) => total + (file.size || 0), 0) /
    (1024 * 1024);

  // ===========================
  // Fetch Files
  const fetchFiles = useCallback(async () => {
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
      console.error(error);
      toast.error("Couldn't fetch files");
    }
  }, [token]);


useEffect(() => {
  let cancelled = false;

  async function loadFiles() {
    try {
      const response = await axios.get(
        "http://localhost:5000/files",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!cancelled) {
        setFiles(response.data);
      }
    } catch (error) {
      if (!cancelled) {
        console.error(error);
        toast.error("Couldn't fetch files");
      }
    }
  }

  loadFiles();

  return () => {
    cancelled = true;
  };
}, [token]);



  // ===========================
  // Upload
  // ===========================
  const handleUpload = async () => {
    if (!selectedFile) {
      toast.warning("Please choose a file");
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

      toast.success("File uploaded successfully!");

      setSelectedFile(null);

      fetchFiles();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Upload failed"
      );
    } finally {
      setUploading(false);
    }
  };

  // ===========================
  // Download
  // ===========================
  const handleDownload = async (id, filename) => {
    try {
      const response = await axios({
        url: `http://localhost:5000/download/${id}`,
        method: "GET",
        responseType: "blob",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = filename;

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      toast.error("Download failed");
    }
  };

  // ===========================
  // Delete
  // ===========================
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

      toast.success("File deleted");

      fetchFiles();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Delete failed"
      );
    }
  };

  // ===========================
  // Logout
  // ===========================
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // ===========================
  // Search
  // ===========================
  const filteredFiles = files.filter((file) =>
    file.filename.toLowerCase().includes(search.toLowerCase())
  );
console.log(storageUsed);
  return (
    <div className="min-h-screen bg-slate-900">

      <Navbar
        userName={user?.name || "User"}
        onLogout={handleLogout}
      />

      <div className="max-w-7xl mx-auto px-8 py-10">

        {/* Top Cards */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          <UserCard
            name={user?.name || "User"}
            email={user?.email || ""}
            filesCount={files.length}
            storageUsed={storageUsed}
          />

          <StorageCard
            used={storageUsed}
            total={100}
          />

        </div>

        {/* Search + Upload */}

        <div className="flex flex-col lg:flex-row justify-between gap-6 mt-10">

          <div className="flex-1">

            <SearchBar
              search={search}
              setSearch={setSearch}
            />

          </div>

          <div>

            <UploadCard
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
              handleUpload={handleUpload}
              uploading={uploading}
            />

          </div>

        </div>

        {/* Files */}

        <div className="mt-12">

          <h2 className="text-3xl font-bold text-white mb-8">
            📁 Your Files
          </h2>

          {filteredFiles.length === 0 ? (

            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-10 text-center text-slate-400">
              No files found.
            </div>

          ) : (

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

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