import React from "react";


const list=[

    "maitrise de figma , html ,Modélisation UML,maitrise de base de donnée mysql,Travail en équipe,Gestion de projet agile (Scrum, Kanban)"

]

function Competences(){
    return(
        <>
        <h1>competences</h1>
       {
        list.map((list) =>{ 
            return <li className="comp"key={list}>{list}</li>

    })};
        </>
    );
}
export default Competences;


