function Login() {

    return (

        <div>

            <h1>Employee Document Portal</h1>

            <h3>Sign In</h3>

            <input
                type="text"
                placeholder="User ID"
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
            />

            <br /><br />

            <a href="/dashboard">

                <button>

                    Login

                </button>

            </a>

        </div>

    );

}

export default Login;
