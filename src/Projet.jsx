import { useState } from "react";
import Projets from "../../projets";
import './styles/proj.css';

function Projet(){
    const[idModifier,setIdModifier]=useState(null);
    const[recherche,setRecherche]=useState("");
    const[taches,setTaches]=useState([]);
    const[tach,setTach]=useState("");


    function supprimerTache(idsupp){
        setTaches(taches.filter((t)=>t.id !== idsupp));
        if(idModifier === idsupp) AnnulerTache();
    }


    function terminerTache(id){
        const tachss = taches.map((t)=>{
            if(t.id === id){
                return {...t,terminee:!t.terminee};
            }
            else{
                return t;
            }
        })
        setTaches(tachss);
    }


    function enregistrer(){
        if(tach.trim()===""){
            alert("saisir une tache");
            return;
        }

        if(idModifier === null){
            setTaches([...taches , {
                id:Date.now(),
                text:tach.trim(),
                terminee : false
            }]);
        }


        else{
            setTaches(
                taches.map((t)=>t.id === idModifier ? {...t,text:tach.trim()} :t)
            );
        }
        setTach("");
        setIdModifier(null);
    }

    function chargetParModifier(t){
        setIdModifier(t.id);
        setTach(t.text);
    }


    function AnnulerTache(){
        setTach("");
        setIdModifier(null);
    }


    const filterTache =taches.filter((t)=>t.text.toLowerCase().includes(recherche.toLowerCase()));
    const terminers = taches.filter((t)=>t.terminee === true).length;


    return(

        <div className="container">
            <h3 className="titre">To Do List</h3>
            <input type="text" className="inputTache" value={recherche} onChange={(e)=>setRecherche(e.target.value)} placeholder="rechercher par une tache..." />
            <p className="compteur">
                {terminers} terminee taches sur : {taches.length}
            </p>
            <input type="text" className="inputTache" placeholder="saisir une tache..." value={tach} onChange={(e)=>setTach(e.target.value)} />
            <button className="btnAjouter" onClick={()=>enregistrer()}>{idModifier ===null ? "ajouter" : "enregistrer"}</button>
            <button className="btnAnnuler" onClick={AnnulerTache}>Annuler</button>
            <div className="tache">
                <table border={1} cellPadding={2}>
                    <thead>
                        <tr>
                            <th>tache</th>
                            <th>delete</th>
                            <th>update</th>
                            <th>terminer</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filterTache.map((t)=>(
                         <Projets key={t.id} tache={t} supprimer={supprimerTache} modifier={chargetParModifier}  terminer={terminerTache} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

    );
}
export default Projet;