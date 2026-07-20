const totlaAmount = 1500;

if(totlaAmount > 5000){
    const discout =30;
    const discountAmmount = totlaAmount/100*discout;
    const paymanet = totlaAmount - discountAmmount;
    console.log(paymanet);
}
else if (totlaAmount > 2000){
    const discout =10;
    const discountAmmount = totlaAmount/100*discout;
    const paymanet = totlaAmount - discountAmmount;
    console.log("Please Pay ", paymanet);
    
}
else {
    const payment =totlaAmount;
    console.log("Please Pay ", payment);
}