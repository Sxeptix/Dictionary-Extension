//Firebase code !! don't touch--
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getDatabase,ref,push} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";
const firebaseConfig = {
    databaseURL: "https://dictionary-extension-b113b-default-rtdb.asia-southeast1.firebasedatabase.app/"
};
const app = initializeApp(firebaseConfig);
const database= getDatabase(app);
const dictDB = ref(database,"dictionaryDB");

console.log(database)

console.log(app);
//--!!--

const dictionary = new Map();

const addBtn = document.getElementById("add-button");

const test = document.createElement('div')
const newEl =  document.querySelector('.block')

newEl.appendChild(test)



//set function for adding wrds
addBtn.addEventListener('click',function(){
    const addInput = document.getElementById("input-field").value;
    console.log(addInput);

    searchWrds(addInput);
    renderWrds(addInput);


});

//function to retirive info from dictionary API
async function searchWrds(word){
    try{
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        const data = await response.json();

        const definition = data[0].meanings[0].definitions[0].definition;

        renderDef(definition);

        console.log(definition);

        dictionary.set(word,definition);
        push(dictionaryDB,dictionary)


    } catch(error){
        console.log("word not found or API error",error);
    }
}

//set function to render words in glossary tile
function renderWrds(word){
    document.getElementById('title').innerHTML = word.toLowerCase();
}

function renderDef(definition){
    document.getElementById("def").innerHTML = definition;
}


