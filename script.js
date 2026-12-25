const firebaseConfig = {
  apiKey: "AIzaSyAWhGfuX9EDqrosxoZeuuoO2YprdQwX9J4",
  authDomain: "visualizersharer.firebaseapp.com",
  databaseURL: "https://visualizersharer-default-rtdb.firebaseio.com",
  projectId: "visualizersharer",
  storageBucket: "visualizersharer.firebasestorage.app",
  messagingSenderId: "953930738412",
  appId: "1:953930738412:web:9f0142cce44baa1c2d13c9"
};
firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");
 
 
const tree = document.getElementById("box"); // area to place song
const hint = document.getElementById("hint"); // tells you click to place the song
const hangButton = document.getElementById("hangButton"); //button to start to place a song
const cancelButton = document.getElementById("cancelButton"); // cancels placing song
 
const writeBox = document.getElementById("writeBox"); // DELETE
const form = document.getElementById("form"); // DELETE
const nameInput = document.getElementById("nameInput"); // DELETE
const messageInput = document.getElementById("messageInput"); // DELETE
const formCancel = document.getElementById("formCancel"); // DELETE
 
const readBox = document.getElementById("readBox"); // Dialog of the text put in
const readGift = document.getElementById("readGift"); // Pulls gift stuff
const readMessage = document.getElementById("readMessage"); // Pulls message
const readName = document.getElementById("readName"); // Pulls name
const closeButton = document.getElementById("closeButton"); // pills name
 
 
let R = 0;
let G = 0;
let B = 0;
let placing = false;
 
 
function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
 
    image.addEventListener("click", function () { // ADD CODE HERE TO LOAD THE GIFT!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });
 
    tree.appendChild(image);
}
 
 
notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});
 
 
hangButton.addEventListener("click", function () {    // Start placing --------------
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});
 
function stopPlacing() {     // stop placing --------------
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}
 
cancelButton.addEventListener("click", stopPlacing);
 
 
tree.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = tree.getBoundingClientRect();
    R = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});
 
 
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        R: R,
        G: G,
        B: B,
    });
 
    messageInput.value = "";
    writeBox.close();
});
