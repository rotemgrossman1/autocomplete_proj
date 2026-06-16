// 1. Import the core module
// const readline = require('readline');
// const views = require('./views')


const autoComplete = new AutoCompleteTrie();   
const statusAlert = document.querySelector("#status-alert");
//helper function to determine only one word as input
function verifyinputLength(input){
    //verify that only one word in the input, so no 2 words o no input valid
    input = input.trim().split(" ")
    return input.length===1

}  

// //helper check if a word is valid
function isValidWord(word) {
    return /^[a-zA-Z]+$/.test(word);
}

// function printCurrentWords() {
//     // Passing an empty string "" tells the Trie to find all words from the root node
//     const allWords = autoComplete.predictWords("");
    
//     console.log("--- Current Words in Dictionary ---");
//     if (allWords.length === 0) {
//         console.log("(The dictionary is currently empty)");
//     } else {
//         // Prints each word on a new line with its index
//         allWords.forEach((word, index) => {
//             console.log(`${index + 1}. ${word}`);
//         });
//     }
//     console.log(`Total count: ${allWords.length}`);
//     console.log("-----------------------------------");
// }
function populateCounter(){
    const allWords = autoComplete.predictWords("");
    document.querySelector("#word-count").textContent = allWords.length;
}
function displayStatus(message, type) {
   
    if (!statusAlert) return;

    // 1. Reset the classes so old colors don't mix with new colors
    statusAlert.className = "alert"; 

    // 2. Add the specific styling class (either 'success' or 'error')
    statusAlert.classList.add(type);

    // 3. Set the text message
    statusAlert.textContent = message;
}
// --- 1. GRAB RAW INPUT ---
function readInput() {
    const addWordInput = document.querySelector("#word-input");
    if (!addWordInput) return "";
    
    // Grab, trim, and normalize the text to lowercase
    return addWordInput.value.trim().toLowerCase();
}

// --- 2. PROCESS VALIDATION AND TRIE INSERTION ---
function validateAndAddWord(word) {
    const addWordInput = document.querySelector("#word-input");

    // Check 1: One word only
    if (!verifyinputLength(word)) {
       displayStatus("Please enter only ONE word.", "error");
        return; 
    }
    
    // Check 2: Valid letters only
    if (!isValidWord(word)) {
        displayStatus("Word must contain only letters (A-Z) and cannot be blank.", "error");
        return; 
    }

    // Check 3: Duplicate check, then insert
    if (autoComplete.findWord(word)) {
        displayStatus("Word already added", "error");
    } else {
        autoComplete.addWord(word);
        displayStatus(`Successfully added: "${word}"`, "success");
        
        // Print the dictionary to show it keeps growing!
        // printCurrentWords();
        populateCounter();
    }
    
    // Clear the input field so the user can type the next word immediately
    if (addWordInput) {
        addWordInput.value = "";
    }
}

// --- 3. INITIALIZE EVENT LISTENER ---
function setupAddWordListener() {
    const addBtn = document.querySelector("#add-btn");
    const addWordInput = document.querySelector("#word-input");

    if (addBtn && addWordInput) {
        addBtn.addEventListener("click", function(event) {
            event.preventDefault();
            
            // Call function 1 to get the text
            const addInputText = readInput(); 
            
            // Call function 2 to process the text
            validateAndAddWord(addInputText); 
        });
    } else {
        console.error("HTML elements not found!");
    }
}

const suggInput = document.querySelector("#search-input")
suggInput.addEventListener("input",function(event){
    const currText = suggInput.value
    // console.log(currText)
    // Check 1: One word only
    if (!verifyinputLength(currText)) {
       displayStatus("Please enter only ONE word.", "error");
        return; 
    }
    
    // Check 2: Valid letters only
    if (!isValidWord(currText)) {
        displayStatus("Word must contain only letters (A-Z) and cannot be blank.", "error");
        return; 
    }
    const suggArr = autoComplete.predictWords(currText)
    const suggList = document.querySelector("#suggestions-list")
    suggList.textContent = ""
    for(let suggestion of suggArr){
        const listSugg = document.createElement("li");

        listSugg.textContent = suggestion
        suggList.appendChild(listSugg)
    }
    suggList.classList.remove("hidden");
    // console.log(suggArr)
})
setupAddWordListener();
