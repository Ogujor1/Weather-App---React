import React, {useState} from "react";

function Greeting({name}){
  return( 
  <div>
    <h1>Hello, {name}</h1>
  </div>);
}

function App(){
  return (
    <div>
      <h1>React Class!!!</h1>
      <Greeting name = "Sarah"/>
    </div>
  );
}

// CREATE A FUNCTION THAT CHECKS CLICKS ON AN APP
function Counter (){
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1)
 }; 

 return (
  <div>
    <p> You clicked {count} times.</p>
    <button onClick={handleClick}>Click Me</button>
  </div>
 );
}

function LoginForm(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const updateEmail = (event) => {
    setEmail(event.target.value);
  };
  
  const updatePassword = (event) => {
    setPassword(event.target.value);
  };
  

  const handleSubmit = (event) => {
    event.preventDefault()
    alert(`Email: ${email}, Password: ${password}`)
  };

  return (
    <div>
      <h1>Login Here</h1>
      <div className="login-form">
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Enter Your Email" onChange={updateEmail}/>
          <label className="email">Email</label>
          <input type="password" placeholder="Enter Your Password" onChange={updatePassword}/>
          <label className="password">Password</label>
          <button className="submit-button" type="submit" >Login</button>
        </form>
      </div>
    </div>
  );
};