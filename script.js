
const msg = document.getElementById("msg");

const chat = document.getElementById("chat");


msg.addEventListener("keypress", function(e){

if(e.key==="Enter"){

if(msg.value==="") return;

chat.innerHTML +=

`<div class="user">${msg.value}</div>`;


setTimeout(()=>{

chat.innerHTML +=

`<div class="bot">

AI Response:<br>

NayePankh Foundation uses AI to provide
education, guidance and smart solutions.

</div>`;

chat.scrollTop=chat.scrollHeight;

},500);

msg.value="";

}

});
