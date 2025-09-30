
import Usercontextprovider from './Context/Usercontextprovider'
import Login from './Components/Login'
import Profile from './Components/profile'
import './App.css'

function App() {
 

  return (
    <Usercontextprovider>

   <h1>Hello</h1>
    <Login/>
    <Profile/>
    </Usercontextprovider>
  )
}

export default App
