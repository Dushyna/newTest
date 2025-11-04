const Contact=({text, contactWay,path})=>{
return (
<div className ={'contact'}>
    <img src={path} alt={text} />
<div className= {'contact_in'}>
    <p>{text}</p>
    <p>{contactWay}</p>
</div>
</div>
)
}

export default Contact