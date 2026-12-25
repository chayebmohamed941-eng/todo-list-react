/*import { useState } from "react";
function State(){
    const[status,setStatus]=useState(true);
    return(
       <>
       <h1> curret status est : {String(status)}</h1>
       <button onClick={()=>setStatus(!status)}>toggle status</button>
       </>
    )
}
    useState avec boolean 
export default State;*/
/*import { useState } from "react";
function State(){
    const[names,setNames]=useState(["ali","mazen","hasan"])
   
     function handelClick(){
         setNames([...names,"mohamed"])
     } 
     

    return(
       <>
         {names.map((name)=>{
             return <h3>{name}</h3>
         })}
         <button onClick={handelClick} >add mohamed</button>
       
       </>
    )
}
export default State;*/












/*  import { useState } from "react";
import './styles/App.css';
function App(){
    const[tach,setTach]=useState("");
    const[taches,setTaches]=useState([]);
    const[indexModifier,setIndexModifier]=useState(null);

    function ajouterTache(){
        if(tach.trim()===""){
            return;
        }
        setTaches([...taches,{
            texte:tach,
            terminee:false
        }]);
        setTach("");
    }
    function supprimerTache(indexs){
        const tache = taches.filter((t,index)=> index !== indexs);
        setTaches(tache);
    }

    function modifierTache(index){
        setIndexModifier(index);
        setTach(taches[index].texte);
    }

    function enregistrerTache(){
        const tachs =taches.map((t,index)=>{
            if(index === indexModifier){
                return {
                    texte:tach
                };
            }
            else{
                return t
            }
        })
        setTaches(tachs);
        setTach("");
        setIndexModifier(null);
    }
    function annulerModification(){
        setTach("");
        setIndexModifier(null);
    }

    
    function terminerTache(index){
        const tachss = taches.map((t,i)=>{
            if(i===index){
                return{...t,terminee : !t.terminee};
            }
            else{
                return t;
            }
        })
        setTaches(tachss);
    }
    const terminees =taches.filter(t=>t.terminee).length;
    function supprimerTout(){
        setTaches([]);
        setTach("");
        setIndexModifier(null);
    }
    return(
        <div className="container">
        <h1 className="titre" >to do list</h1>
        <p className="compteur" >{terminees}taches terminees sur {taches.length}</p>
        <button className="btnTout" onClick={supprimerTout} >Tout supprimer</button>
        <input className="inputTache" type="text" value={tach} onChange={(e)=>setTach(e.target.value)} placeholder="ecrire une tache ..."/>
       {indexModifier === null &&(
         <button className="btnAjouter" onClick={ajouterTache} >ajouter</button>
       )}
        {taches.map((t,index)=>{
            return(
                <div  className="tache"  key={index} >
                    <input type="checkbox" checked={t.terminee} onChange={()=>terminerTache(index)} />
                    <p style={{textDecoration:t.terminee ? "line-through" : "none"}} >{t.texte}</p>
                    {indexModifier === null && (
                     <button className="btnSupprimer" onClick={() => supprimerTache(index)}>supprimer</button>
                    )}
                    {indexModifier === null && (
                      <button className="btnModifier" onClick={() => modifierTache(index)}>modifier</button>
                    )}
                    {indexModifier === index && (
                        <button className="btnEnregistrer" onClick={enregistrerTache} >enregistrer</button>
                    )}
                    {indexModifier === index &&(
                        <button className="btnAnnuler" onClick={annulerModification} >Annuler</button>
                    )}
                </div>
            )
        })}
        </div>
    )
}
export default App;   */








