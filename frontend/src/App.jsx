import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [username, setUsername] = useState('');
  const [password,setPassword] = useState('')
  useEffect(()=>{
    fetchBooks()
  },[])
  const fetchBooks = async()=>{
    const res = await fetch('http://127.0.0.1:8000/api/book-api/')
    const data = await res.json()
    console.log(data);
  }
  const addBook = async()=>{
    const token = localStorage.getItem('access')
    const res = fetch('http://127.0.0.1:8000/api/books/', {
      method:'POST',
      headers: {
        'Content-Type':'application/json',
        'Authorization':`Bearer ${token}`
    },
      body:JSON.stringify({title:'ABmnoC',author:'mon',price:450})
    })
    console.log(res)
  }

  const handleLogin = async(e)=>{
    e.preventDefault();
    const res = await fetch('http://127.0.0.1:8000/api/auth/login/',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({username,password})
    })
    const data = await res.json()
    localStorage.setItem('refresh',data.refresh)
    localStorage.setItem('access',data.access)
  }
  return (
    <>
      <button onClick={addBook}>Add book</button>

      <form onSubmit={handleLogin}>
        <input type="text" value={username} placeholder='username' name="username" onChange={(e)=>setUsername(e.target.value)} id="" />
        <input type="password" value={password} placeholder='password' name="password" onChange={(e)=>setPassword(e.target.value)} id="" />
        <button type='submit'>Login</button>
      </form>
    </>
  )
}

export default App
