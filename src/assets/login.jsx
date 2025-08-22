function Login(){
    return(
        <div>
        <form action="Login">
            <fieldset>
                <legend>Login Form</legend>
                <p className="input-box">
                    <label htmlFor="">Username : </label>
                    <input type="text" placeholder="Enter name" required/>
                </p>
                <p className="input-box">
                    <label htmlFor="">Password : </label>
                    <input type="password" required placeholder="Enter Pass" />
                </p>
                <p>
                    <button className="btn-box">Submit</button>
                </p>
            </fieldset>
        </form>
        </div>
    )
}

export default Login