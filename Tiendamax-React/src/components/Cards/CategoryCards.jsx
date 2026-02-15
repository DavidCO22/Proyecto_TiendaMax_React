import  "./cards.css"


export default function CategoryCard({item,admin=false,removeAction,funct=null,addButton=false}) {

    return(
        <div className="cardGroup">
            <button style={{display:admin&&!addButton?"block":"none"}} onClick={removeAction} className="removeButton">x</button>
            <button onClick={funct} className="categoryCard">
            <img className="categoryImg" src={`http://localhost:5179/images/${item.image}`} alt="" />
            <h2 className="categoryTitle">{item.name}</h2>
        </button>
        </div>
        
    )
}