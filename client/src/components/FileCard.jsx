function FileCard({ file, onDownload, onDelete }) {

  const extension = file.filename
    .split(".")
    .pop()
    .toLowerCase();

  const getIcon = () => {
    switch (extension) {
      case "pdf":
        return "📕";

      case "doc":
      case "docx":
        return "📘";

      case "png":
      case "jpg":
      case "jpeg":
        return "🖼️";

      case "zip":
      case "rar":
        return "📦";

      case "ppt":
      case "pptx":
        return "📙";

      case "xls":
      case "xlsx":
        return "📗";

      default:
        return "📄";
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return "0 KB";

    const kb = bytes / 1024;

    if (kb < 1024) {
      return `${kb.toFixed(2)} KB`;
    }

    return `${(kb / 1024).toFixed(2)} MB`;
  };

  return (

    <div
      className="
      bg-slate-800
      border
      border-slate-700
      rounded-3xl
      p-4
      hover:border-blue-500
      hover:-translate-y-2
      hover:shadow-2xl
      hover:shadow-blue-500/20
      transition-all
      duration-300
      "
    >

      {/* File Icon */}

      <div className="flex justify-center">

        <div className="text-5xl">
          {getIcon()}
        </div>

      </div>

      {/* File Name */}

      <h3
        className="
        text-white
        text-base
        font-semibold
        text-center
        mt-3
        truncate
        "
      >
        {file.filename}
      </h3>

      {/* Badge */}

      <div className="flex justify-center mt-4">

        <span
          className="
          bg-blue-600
          text-white
          text-xs
          px-4
          py-1
          rounded-full
          uppercase
          "
        >
          {extension}
        </span>

      </div>

      {/* Size */}

      <p className="text-center text-slate-400 mt-5">
        {formatSize(file.size)}
      </p>

      {/* Upload Date */}

      <p className="text-center text-slate-500 text-sm mt-2">

        {new Date(file.uploaded_at).toLocaleDateString()}

      </p>

      {/* Buttons */}

      <div className="flex gap-3 mt-6">

        <button
          onClick={() =>
            onDownload(file.id, file.filename)
          }
          className="
          flex-1
          bg-blue-600
          hover:bg-blue-700
          text-white
          py-2
          text-sm
          rounded-xl
          transition
          "
        >
          ⬇ Download
        </button>

        <button
          onClick={() => onDelete(file.id)}
          className="
          bg-red-600
          hover:bg-red-700
          text-white
          px-5
          rounded-xl
          transition
          "
        >
          🗑
        </button>

      </div>

    </div>

  );
}

export default FileCard;