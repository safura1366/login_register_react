import { useState } from "react";
import "./App.css";
function App() {
  const [formType, setFormType] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email,setEmail]=useState("")
  const loginHandler = (event) => {
    event.preventDefault()
    console.log(`you login ${username} with password ${password}`);
  };
  const registerHandler=(event)=>{
     event.preventDefault()
     console.log(`you register ${username} with password ${password} and email ${email}`)
  }
  return (
    <div className="login-page ">
      <div className="form" onSubmit={loginHandler}>
        {formType === "login" ? (
          <form className="login-form ">
            <input
              value={username}
              type="text"
              placeholder="username"
              onChange={(event) => {
                setUsername(event.target.value);
              }}
            />
            <input
              value={password}
              type="password"
              placeholder="password"
              onChange={(event) => {
                setPassword(event.target.value);
              }}
            />
            <button type="submit">login</button>
            <p className="message" onClick={() => setFormType("register")}>
              Not registered? <a href="#">Create an account</a>
            </p>
          </form>
        ) : (
          <form className="register-form" onSubmit={registerHandler}>
            <input type="text" placeholder="name" value={username} onChange={(event)=>{setUsername(event.target.value)}}/>
            <input type="password" placeholder="password" value={password} onChange={(event)=>{setPassword(event.target.value)}}/>
            <input type="text" placeholder="email address" value={email} onChange={(event)=>{setEmail(event.target.value)}}/>
            <button>create</button>
            <p className="message" onClick={() => setFormType("login")}>
              Already registered? <a href="#">Sign In</a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
