import img1 from './assets/Tai.jpeg'
import img2 from './assets/Scot.jpeg'
import img3 from './assets/shot.jpeg'
import img4 from './assets/zimpara.jpg'

function List() {
    let info = [
        {
            id: 1,
            img: img1,
            name: "Tai",
            country: "Thailand",
            price: 100
        },
        {
            id: 2,
            img: img2,
            name: "Scot",
            country: "Great British",
            price: 150
        },
        {
            id: 3,
            img: img3,
            name: "Shot",
            country: "Scotland",
            price: 50
        },
        {
            id: 4,
            img: img4,
            name: "Zim",
            country: "Algeria",
            price: 50
        }
    ]
    return (
        <div>

            {info.map( cats => (
            <div key={cats.id} className='white'>
                <img src={cats.img} alt="" />
                <h2>{cats.name}</h2>
                <p>{cats.country}</p>
                <mark>{cats.price}</mark>
            </div>
        ))}
        </div>
    )
}

export default List