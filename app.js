// 1. Import the core module
// const readline = require('readline');
// const views = require('./views')


const autoComplete = new AutoCompleteTrie();   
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
        console.error("Error: Please enter only ONE word.");
        return; 
    }
    
    // Check 2: Valid letters only
    if (!isValidWord(word)) {
        console.error("Error: Word must contain only letters (A-Z) and cannot be blank.");
        return; 
    }

    // Check 3: Duplicate check, then insert
    if (autoComplete.findWord(word)) {
        console.error("Error: word already added");
    } else {
        autoComplete.addWord(word);
        console.log("Successfully added:", word);
        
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
    if (!verifyinputLength(currText)) {
        console.error("Error: Please enter only ONE word.");
        return; 
    }
    
    // Check 2: Valid letters only
    if (!isValidWord(currText)) {
        console.error("Error: Word must contain only letters (A-Z) and cannot be blank.");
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

//now we start building the word guesser


// // 3. Define the recursive function that powers the loop
// function startAppLoop() {
//     // rl.question pauses execution and waits for user input
//     rl.question('> ', (userInput) => {
//         // Clean up the text input
//         const cleanInput = userInput.trim().toLowerCase();


//         //convert clean input into an array separated by spacebar
//         let arrInput = cleanInput.split(" ")


    
//         let command = arrInput[0]
//         switch(command){
//             case "exit":
//                 if(!verifyNumberofArguments(command, arrInput, 1)){
//                     views.printArgumentsProblem(command, 1)
//                     break;
//                 }
//                 views.printExit();
//                 rl.close(); 
//                 return;
//             case "help":
//                 if(!verifyNumberofArguments(command, arrInput, 1)){
//                     views.printArgumentsProblem(command, 1)
//                     break;
//                 }
//                 views.printHelp() 
//                 break;
//             case "add":
//                 if(!verifyNumberofArguments(command, arrInput, 2)){
//                     views.printArgumentsProblem(command, 2)
//                     break;
//                 }
//                 const word = arrInput[1]
//                 if(!isValidWord(word)){
//                     views.printInvalidWord(word)
//                     break;
//                 }
//                 if(!autoComplete.findWord(word)){
//                     if(autoComplete.addWord(word)){
//                     views.printWordAdded(word)
//                     }
//                 }
//                 else{
//                     views.printWordExists(word)
//                 }
//                 break;
//             case "find":
//                 if(!verifyNumberofArguments(command, arrInput, 2)){
//                     views.printArgumentsProblem(command, 2)
//                     break;
//                 }
//                 const argument = arrInput[1]
//                 if(!isValidWord(argument)){
//                     views.printInvalidWord(argument)
//                     break;
//                 }
//                 if (autoComplete.findWord(argument)) {
//                     views.printWordExists(argument);
//                 } else {
//                     views.printNotFound(argument);
//                 }
//                 break;
//             case "complete":
//                 if(!verifyNumberofArguments(command, arrInput, 2)){
//                     views.printArgumentsProblem(command, 2)
//                     break;
//                 }
//                 const prefix = arrInput[1]
//                 if(!isValidWord(prefix)){
//                     views.printInvalidWord(prefix)
//                     break;
//                 }
//                 const predictions = autoComplete.predictWords(prefix)
//                 views.printPredictions(prefix, predictions)
//                 break;
//             default:
//                 views.printBadCommand(command)
            

            
            
//         }

//         // 4. Re-trigger the prompt to keep the loop spinning safely
//         startAppLoop();
//     });
// }

// // Kick off the loop for the very first time
// startAppLoop();
