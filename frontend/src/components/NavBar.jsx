import { useState, useEffect } from "react";
import "../assets/style.css";
import "../assets/nav.css";
import SidePanel from "./SidePanel";
import useFetch from "../hooks/useFetch";
import AlertPopUp from '../components/AlertPopUp'

const NavBar = () => {
    const [panelOpen, setPanelOpen] = useState(false)

    const sidePanel = panelOpen ? 'activeSidePanel' : ''
    const modalOverviewStatus = panelOpen ? 'activeModalOverview' : ''

    const openSidePanel = () => {
        setPanelOpen(!panelOpen)
    }

      // Alert Pop Up 
      const [notification, setNotification] = useState({ show: false, message: '', type: ''})
      const showNotification = (message, type) => {
        setNotification({ show: true, message: message, type: type })
      }

    const API_URL = import.meta.env.VITE_BACKEND_API_URL
    const { api_data, setApi_data, loading, error } = useFetch(`${API_URL}/api/user`);

    useEffect(() => {
        if (!loading && api_data) {
            if (api_data.message === "Unauthorized. Please login first.") {
                window.location.href = "./auth"
            }

            console.log(api_data)
        }
    }, [api_data, loading]);

    return (
        <>
            <AlertPopUp notification={notification} setNotification={setNotification}/>
            <SidePanel openSidePanel={openSidePanel} sidePanel={sidePanel} />
            <div className={`modal-overview ${modalOverviewStatus}`} onClick={openSidePanel}></div>
            <div className="fixed-width">
                <nav>
                    <ul>
                        <li className="closePanel">
                            <i className="fa fa-bars" style={{ cursor: "pointer"}} onClick={openSidePanel}></i>
                            <div>
                                <h4>Rent Ease</h4>
                                <p>OWNER WORKSPACE</p>
                            </div>
                        </li>

                        <li className='breadcrump' style={{fontSize: "14px", display: "none"}}> <span style={{color: "var(--secondary-color)", padding: "0 10px"}}>Workspace</span>  {"-"} <span style={{color: "var(--primary-color)", padding: "0 10px", fontWeight: "bold"}}> Dashboard</span></li>

                        <li>
                            <i className="fa-regular fa-bell"></i>
                            <p>JD</p>
                        </li>
                    </ul>
                </nav>
            </div>
        </>
    )
}

export default NavBar