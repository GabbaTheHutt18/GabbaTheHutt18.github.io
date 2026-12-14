import { NavBar } from '../Components/NavBar';
import sideBar from "../Assets/MeSide.png";
import "./HomeStyle.css"
export function Home()
{
    return (
        <div className="Library">
                
            <div className="libLeft">
                <img src={sideBar} alt="" />
            </div>
            <div className="Centre">
                <div className="ScrollButton"><NavBar/></div>
                    
                    
                </div>
                
            <div className="libRight">
                <img src={sideBar} alt="" />
            </div>
                
        </div>
                
    )

}