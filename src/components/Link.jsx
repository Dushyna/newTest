const Link=({path, linkName})=> {
    return (
               <a href={path} className={'link'}> {linkName}</a>

    )
}
export default Link