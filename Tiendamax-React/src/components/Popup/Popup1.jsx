import "./popupStyles.css"

export default function Popup1({submitFunc,exitFunc,titlePopup,errorPopup,inputType,inputPlaceholder,inputValue,setInputValue,redButtonFunc,redButtonText,greenButtonDisable,greenButtonType,greenButtonText,greenButtonFunc}){

    return(

        <div className="background">
            <form className="categoryCreator" onSubmit={submitFunc}>
                
                <button onClick={exitFunc} className="exit">x</button>

                <h3>{titlePopup}</h3>

                <h4 style={{color:"red"}}>{errorPopup}</h4>

                <input  type={inputType} placeholder={inputPlaceholder} value={inputValue} onChange={e=>setInputValue(e.target.value)} />

                <div className="addButton">
                    <button onClick={redButtonFunc} className="cancel">{redButtonText}</button>
                    <button disabled={greenButtonDisable} className={!greenButtonDisable?"add":"add disabled"} onClick={greenButtonFunc} type={greenButtonType}>{greenButtonText}</button>
                </div>
            </form>
            
        </div>
    )

}