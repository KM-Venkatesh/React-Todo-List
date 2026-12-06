import { UserContext } from "../App";
import { useContext } from 'react'

function Header(props){
    console.log(props);
    let {user:{uName}}=useContext(UserContext);
return <header>
    <h1>TO-DO-LIST-{uName}</h1>
</header>
}
export default Header;