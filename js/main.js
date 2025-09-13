 function updateQuantity()
 {
    //alert("function ready");
    let qty = document.getElementById("qty");
    // alert(qty.value);
    let price = document.getElementById("price").innerText;
    // alert(price);
    // alert(qty.value*price);
    let totalprice = (qty.value)*price;
    let tprice = document.getElementById("totalprice");
    tprice.innerText = totalprice = "("+qty.value +"item);"+totalprice;
 }