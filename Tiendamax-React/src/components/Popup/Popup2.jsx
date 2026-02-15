import { data } from "react-router-dom"
import "./popupStyles.css"

export default function Popup2({submitFunc,exitFunc,titlePopup,errorPopup,inputItemList,setInputValue,redButtonFunc,redButtonText,greenButtonDisable,greenButtonType,greenButtonText,greenButtonFunc}){


    const control = (e)=>{
        e.preventDefault()
        console.log("funcion = " + greenButtonDisable)
    }


    return(

        <div className="background">
            <form className="categoryCreator two" onSubmit={submitFunc}>
                
                <button onClick={exitFunc} className="exit">x</button>

                <h3>{titlePopup}</h3>

                <h4 style={{color:"red"}}>{errorPopup}</h4>
                <div className="inputList" >
                {Object.keys(inputItemList).map((item,index)=>(
                    <>
                    <label key={"label"+index} htmlFor={index}>{inputItemList[item].title}</label>
                    <input key={"input"+index} type={inputItemList[item].type} value={inputItemList[item].data} placeholder={`${inputItemList[item].title}`} onChange={(e)=>{setInputValue(prev => ({...prev,[item]:{...prev[item],data:e.target.value}}))}}/>
                    </>
                ))}
                </div>

                <div className="addButton">
                    <button onClick={redButtonFunc} className="cancel">{redButtonText}</button>
                    <button disabled={greenButtonDisable} className={!greenButtonDisable?"add":"add disabled"} onClick={greenButtonFunc} type={greenButtonType}>{greenButtonText}</button>
                </div>
            </form>
            
        </div>
    )

}