import { FaReact, FaPython, FaLinux } from "react-icons/fa";
import { SiSap, SiMysql } from "react-icons/si";

function TechStack() {

const style = {
fontSize:"40px",
margin:"20px",
animation:"float 3s ease-in-out infinite"
}

return(

<section style={{
background:"#020617",
color:"white",
padding:"80px",
textAlign:"center"
}}>

<h2 style={{marginBottom:"40px"}}>
Tech Stack
</h2>

<div style={{
display:"flex",
justifyContent:"center",
flexWrap:"wrap"
}}>

<FaReact style={style}/>
<FaPython style={style}/>
<FaLinux style={style}/>
<SiMysql style={style}/>
<SiSap style={style}/>

</div>

</section>

)

}

export default TechStack