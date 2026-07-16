import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
    const [files, setFiles] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);

    useEffect(() => {
        const fetchFiles = async () => {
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

                setFiles(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchFiles();
    }, []);

    const handleUpload = async () => {

        if (!selectedFile) {
            alert("Please choose a file.");
            return;
        }

        const formData = new FormData();
        formData.append("file", selectedFile);

        const token = localStorage.getItem("token");

        try {

            await axios.post(
                "http://localhost:5000/upload",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("File uploaded successfully!");

            window.location.reload();

        } catch (error) {

            alert(error.response?.data?.message || "Upload failed");

        }

    };

    const handleDownload = async (id, filename) => {

    const token = localStorage.getItem("token");

    try {

        const response = await axios.get(
            `http://localhost:5000/download/${id}`,
            {
                responseType: "blob",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const url = window.URL.createObjectURL(
            new Blob([response.data])
        );

        const link = document.createElement("a");

        link.href = url;
        link.setAttribute("download", filename);

        document.body.appendChild(link);

        link.click();

        link.remove();

        window.URL.revokeObjectURL(url);

    } catch (error) {

        alert(error.response?.data?.message || "Download failed");

    }

};

    const handleDelete = async (id) => {

        const token = localStorage.getItem("token");

        try {

            await axios.delete(
                `http://localhost:5000/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("File deleted successfully!");

            setFiles(files.filter(file => file.id !== id));

        } catch (error) {

            alert(error.response?.data?.message || "Delete failed");

        }

    };

    const handleLogout = () => {

    localStorage.removeItem("token");

    alert("Logged out successfully!");

    window.location.href = "/login";

};

    return (
        <div style={{ padding: "30px" }}>
            <div
    style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    }}
>
    <h1>CloudVault Dashboard</h1>

    <button onClick={handleLogout}>
        Logout
    </button>
</div>

            <input
                type="file"
                onChange={(e) => setSelectedFile(e.target.files[0])}
            />

            <br />
            <br />

            <button onClick={handleUpload}>
                Upload File
            </button>

            <hr />

            <h2>Your Files</h2>

            {files.length === 0 ? (
                <p>No files uploaded.</p>
            ) : (
                <ul>
                    {files.map((file) => (
                        <li key={file.id} style={{ marginBottom: "15px" }}>
                            📄 {file.filename}

                            <button
                                onClick={() => handleDownload(file.id, file.filename)}
                                style={{ marginLeft: "15px" }}
                            >
                                Download
                            </button>

                            <button
                                onClick={() => handleDelete(file.id)}
                                style={{ marginLeft: "10px" }}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Dashboard;