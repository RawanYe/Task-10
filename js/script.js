
var cartContent = document.querySelector("#content")
var showPriceBtn = document.querySelector("#showPriceBtn")
var totalCart = document.querySelector("#totalPrice")
var products = document.querySelectorAll(".products-parent .items-container .item")
var buyBtn = document.querySelectorAll(".products-parent .items-container .item .buyBtn")
var total = 0

buyBtn.forEach(function(buy){
	buy.onclick = function(){

		var productName = buy.parentElement.querySelector(".product-name").textContent;
		var productPrice = buy.parentElement.querySelector(".product-price").textContent;

		cartContent.innerHTML += productName + " - ";
		cartContent.innerHTML += productPrice + "<br>";

		total += +(buy.parentElement.querySelector(".product-price").getAttribute("price"));

		if (cartContent.innerHTML != ""){
			showPriceBtn.style.display = "block"
		}
	}


})

function showTotal() {
	totalCart.innerHTML = "Total = "+ total + " $"
	totalCart.style.display = "block"
}

showPriceBtn.onclick = showTotal