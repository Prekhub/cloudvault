function FileCard({ file, onDownload, onDelete }) {

  console.log("FILECARD RECEIVED:", file);


  const extension = file.filename
    .split(".")
    .pop()
    .toLowerCase();



  const getIcon = () => {

    switch(extension){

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

    if(!bytes) return "0 KB";

    const kb = bytes / 1024;

    if(kb < 1024){
      return `${kb.toFixed(2)} KB`;
    }

    const mb = kb / 1024;

    return `${mb.toFixed(2)} MB`;

  };



  return (

    <div
      className="
      bg-slate-800
      border border-slate-700
      rounded-2xl
      p-5
      shadow-lg
      hover:border-blue-500
      transition
      "
    >


      <div className="flex justify-between items-center">


        {/* File Details */}

        <div className="flex items-center gap-4">


          <div className="text-5xl">
            {getIcon()}
          </div>



          <div>


            <h3 className="text-white font-semibold text-lg">
              {file.filename}
            </h3>



            <div className="flex gap-3 mt-2">


              <span
                className="
                bg-blue-600
                text-white
                text-xs
                px-3
                py-1
                rounded-full
                uppercase
                "
              >
                {extension}
              </span>



              <span className="text-slate-400 text-sm">
                {formatSize(file.size)}
              </span>


            </div>



            <p className="text-slate-400 text-sm mt-2">

              Uploaded:
              {" "}
              {new Date(
                file.uploaded_at
              ).toLocaleString()}

            </p>



          </div>


        </div>





        {/* Actions */}

        <div className="flex gap-3">


          <button
            onClick={() =>
              onDownload(
                file.id,
                file.filename
              )
            }
            className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4
            py-2
            rounded-xl
            transition
            "
          >
            ⬇
          </button>




          <button
            onClick={() =>
              onDelete(file.id)
            }
            className="
            bg-red-600
            hover:bg-red-700
            text-white
            px-4
            py-2
            rounded-xl
            transition
            "
          >
            🗑
          </button>



        </div>


      </div>


    </div>

  );
}


export default FileCard;