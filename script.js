function change(){
	var input=document.getElementById("user-input");
	var list=document.getElementById("name-list");
	var item=document.createElement("li");
	item.textContent=input.value;
	input.value="";
	list.append(item);
}

function openGift() {

    let gift = document.getElementById("gift-box");

    gift.classList.add("open");

    setTimeout(function() {

        document.getElementById("surprise-message").style.display = "block";

    }, 600);

}

function closeGift() {

    document.getElementById("surprise-message").style.display = "none";

    document.getElementById("gift-box").classList.remove("open");

}
