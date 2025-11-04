import vector from "../assets/Vector.png"
import Link from "../components/Link.jsx"
import Contact from '../components/Contact.jsx'
import iPhone from '../assets/iPhone.png'
import chat from '../assets/chat.png'

 
const Header=()=>{
  return (
    <header>
        <h2>CREATE
        <img src={vector} alt={"X"} />
        </h2>
        <nav>

        <Link path = {'./'} linkName = {'About Us'} />
        <Link path = {'./'} linkName = {'Services'} />
        <Link path = {'./'} linkName = {'Work'} />
        <Link path = {'./'} linkName = {'News'} />
        <Link path = {'./'} linkName = {'Contacts'} />
        </nav>
        <Contact text = {'Call us'} contactWay = {'(405) 555-0128'} path = {iPhone} />
        <Contact text = {'Talk to us'} contactWay = {'hello@createx.com'} path = {chat} />
     </header>
  )  
}

export default Header
