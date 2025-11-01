const boxContainer=document.getElementById("quote")
const quotes=document.getElementById("myButton");
const URL="https://catfact.ninja/fact";


// function to get random quotes
async function getQuote(){
    // try , catch if or else ki trh hota hai try shi rehga chalega nhi to catch ye error handling hota
    try{ 
        // fetch :kisi url se data lete hai promise based hote hai  
    const response =await fetch(URL);
    // json : api code ko readble form m badl jata hai
    const data =await response.json();
    boxContainer.innerText=data.fact;

}catch(error){
    boxContainer.innerText="Failed to fetch quote . please try again..";
    console.log(error);
 }
}
quotes.addEventListener("click",getQuote);
