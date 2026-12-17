import { Routes, Route } from "react-router";
import Index from "./pages/Index";
import Properties from "./pages/Properties";
import Notification from "./pages/Notification";
import Tenant from "./pages/Tenant";
import NotFound from "./pages/404";
import Report from "./pages/Report";
import Settings from "./pages/Settings";
import Logout from "./pages/Logout";
import Auth from "./pages/Auth";

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Index/>} />
        <Route path='/properties' element={<Properties/>} />
        <Route path='/notifications' element={<Notification/>} />
        <Route path='/tenants' element={<Tenant/>} />
        <Route path='/reports' element={<Report/>} />
        <Route path='/settings' element={<Settings/>} />
        <Route path='/logout' element={<Logout/>} />
        <Route path='/auth' element={<Auth/>} />


        <Route path='*' element={<NotFound/>} />
      </Routes>
    </>
  )
}

export default App;