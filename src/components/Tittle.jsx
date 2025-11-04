import vector from '../assets/Vector.png'
const Tittle = () => {
    return (
        <div className={'tittle'}>
            <h1> CREATE
                <img src={vector} alt={'X'}/>
            </h1>
            <h1>CONSTRUCTION
            </h1>

            <p>Cras ultrices leo vitae non viverra. Fringilla nisi quisque consequat, dignissim vitae proin ipsum sed.
                Pellentesque nec turpis purus eget pellentesque integer ipsum elementum felis. </p>
            <div className={'buttons'}>
                <button className={'btn1'}>Learn more about us</button>
                <button className={'btn2'}>contact us</button>
            </div>
        </div>
    )
}

export default Tittle