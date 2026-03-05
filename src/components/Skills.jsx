function Skills(){

const skills = [
{ name:"Python", level:80 },
{ name:"SQL", level:75 },
{ name:"Power BI", level:70 },
{ name:"React", level:65 },
{ name:"Linux", level:70 },
{ name:"SAP Basis", level:60 }
]

return(

<section style={{
padding:"80px",
background:"#020617",
color:"white"
}}>

<h2 style={{fontSize:"32px", marginBottom:"40px"}}>
Skills
</h2>

{skills.map((skill,index)=>(
<div key={index} style={{marginBottom:"25px"}}>

<p>{skill.name}</p>

<div style={{
background:"#1e293b",
height:"10px",
borderRadius:"10px"
}}>

<div style={{
width:`${skill.level}%`,
height:"10px",
background:"#3b82f6",
borderRadius:"10px"
}}/>

</div>

</div>
))}

</section>

)

}

export default Skills