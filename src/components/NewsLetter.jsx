import React from "react";
import './styles/NewsLetter.css';

function NewsLetter() {
    return (
        <div className='newsLetter'>
            <h1>Inserisci la tua email per offerte esclusive</h1>
            <p>Iscriviti ora</p>
            <div>
                <input type="email" placeholder="Inserisci email" />
                <button>Iscriviti</button>
            </div>
        </div>
    );
};

export default NewsLetter;