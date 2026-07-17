function UploadCard({
  selectedFile,
  setSelectedFile,
  handleUpload,
}) {
  return (
    <div className="mt-8 bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-lg">

      <h2 className="text-xl font-bold text-white mb-5">
        📤 Upload New File
      </h2>

      <input
        type="file"
        onChange={(e) => setSelectedFile(e.target.files[0])}
        className="block w-full text-slate-300
        file:mr-4
        file:px-4
        file:py-2
        file:border-0
        file:rounded-lg
        file:bg-blue-600
        file:text-white
        hover:file:bg-blue-700"
      />

      <button
        onClick={handleUpload}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
      >
        Upload File
      </button>

      {selectedFile && (
        <p className="text-slate-400 mt-3">
          Selected: {selectedFile.name}
        </p>
      )}

    </div>
  );
}

export default UploadCard;