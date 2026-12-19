function showMessage(text) {
    document.getElementById("message").innerText= text;
}

function addItem(text) {
    
}

function clearList() {

}

function toggleDark() {
    document.getElementsByTagName("body")[0].style.color=toggleDark();
}

function setupCounter() {
    function onclick(){
        count= count+1;
    }
}

export { showMessage, addItem, clearList, toggleDark, setupCounter };
