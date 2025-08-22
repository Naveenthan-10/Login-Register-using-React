const data = ['','Ece','Cse','IT','AIDS' ]

function Register(){
    return(
        <div>
        <form action="login-file">
            <fieldset>
                <legend>Register Form</legend>
                <p className="input-box">
                    <label htmlFor="">Username : </label>
                    <input type="text" placeholder="Enter name" required/>
                </p>
                <p className="input-box">
                    <label htmlFor="">Password : </label>
                    <input type="password" required placeholder="Enter Pass" />
                </p>
                <p className="input-box">
                    <label htmlFor="">E-Mail : </label>
                    <input type="email" required placeholder="Enter mail" />
                </p>
                <p className="input-box">
                    <label htmlFor="">DOB : </label>
                    <input type="date" placeholder="Enter date" required/>
                </p>
                
                
                <p className="input-box">
                    <label htmlFor="">Dpt : </label>
                    <select  name="" id="" >
                        {data.map(pre=>(
                        <option value={pre} key={pre}>{pre}</option>

                        ))}
                        

                    </select>
                </p>
                <p>
                    <button className="btn-box">Submit</button>
                </p>
            </fieldset>
        </form>
        </div>
    )
}

export default Register