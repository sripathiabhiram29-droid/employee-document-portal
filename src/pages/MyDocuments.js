import Navbar from "../components/Navbar";

function MyDocuments() {

    return (

        <div>

            <Navbar />

            <h1>My Documents</h1>

            <table border="1">

                <thead>

                    <tr>

                        <th>File Name</th>
                        <th>Upload Date</th>
                        <th>Download</th>

                    </tr>

                </thead>

                <tbody>

                    <tr>

                        <td>Resume.pdf</td>
                        <td>06/15/2026</td>

                        <td>

                            <button>

                                Download

                            </button>

                        </td>

                    </tr>

                    <tr>

                        <td>IDCard.png</td>
                        <td>06/14/2026</td>

                        <td>

                            <button>

                                Download

                            </button>

                        </td>

                    </tr>

                </tbody>

            </table>

        </div>

    );

}

export default MyDocuments;