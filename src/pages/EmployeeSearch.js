import Navbar from "../components/Navbar";

function EmployeeSearch() {

    return (

        <div>

            <Navbar />

            <h1>Employee Search</h1>

            <br />

            <input
                type="text"
                placeholder="Employee ID"
            />

            <br /><br />

            <button>

                Search

            </button>

            <br /><br />

            <table border="1">

                <thead>

                    <tr>

                        <th>Employee ID</th>
                        <th>Name</th>
                        <th>Department</th>

                    </tr>

                </thead>

                <tbody>

                    <tr>

                        <td>1001</td>
                        <td>John Smith</td>
                        <td>Finance</td>

                    </tr>

                    <tr>

                        <td>1002</td>
                        <td>Mary Wilson</td>
                        <td>IT</td>

                    </tr>

                </tbody>

            </table>

        </div>

    );

}

export default EmployeeSearch;