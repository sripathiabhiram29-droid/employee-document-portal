import Navbar from "../components/Navbar";

function Dashboard() {

    return (

        <div>

            <Navbar />

            <div className="container">

                <div className="card">

                    <h1>Dashboard</h1>

                    <h3>Welcome Abhiram</h3>

                    <p>
                        Department : Treasury
                    </p>

                    <p>
                        Role : AWS Developer
                    </p>

                    <p>
                        Last Login : 06/15/2026
                    </p>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;