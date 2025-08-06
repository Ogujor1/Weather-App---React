import React, {useEffect, useState} from "react";

// Todo-LIST  COMPONENT
function TodoItem(){
  const [todo, useTodo] = useState(null);

  useEffect(() =>{
    const fetchTodo = async () =>{
      const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
      const data = await response.json();
      useTodo(data)
    }

    fetchTodo()
  }, []);

  if(!todo){
    return <div>Loading...</div>;
  };

  return(
    <div>
      <h2>Todo List</h2>
      <p>{todo.title}</p>
    </div>
  )
};

// USER PROFILE

function UserProfile({userId}){
  const [user, setUser] = useState(null);

  useEffect(() =>{ 
    const fetchId = async () =>{await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    const data = await response.json()
    setUser(data)
  };

    fetchId(); 
  },[userId]);

  if(!user){
    <div>Loading...</div>
  }
  return (
    <div>
      <h2>Username: {user.name}</h2>
      <h2>Username: {user.email}</h2>
    </div>
  )

};

function App(){
  const[nowUser, setNowUser] = useState(1);
  return(
    <div>
      <UserProfile userId={nowUser}/>
      <button onClick={() => setNowUser(1)}>View User {1}</button>
      <button onClick={() => setNowUser(2)}>View User {2}</button>
    </div>
  )
}

// INFINITE LOOP
function InfiniteLoop () {
  const[count, useCount] = useState(0);
  useCount(prevCount => prevCount + 1)

  return(
    <div>Render {count}</div>
  )
}