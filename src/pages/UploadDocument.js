import Navbar from "../components/Navbar";

function UploadDocument() {

    return (

        <div>

            <Navbar />

            <h1>Upload Document</h1>

            <br />

            <input
                type="text"
                placeholder="Document Name"
            />

            <br /><br />

            <input type="file" />

            <br /><br />

            <button>

                Upload

            </button>

        </div>

    );

}

export default UploadDocument;