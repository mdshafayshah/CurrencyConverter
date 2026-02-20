
const dropDowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const input=document.querySelector("form input");
const msgBox=document.querySelector(".msg");


for (let select of dropDowns) {
    for (let currcode in countryList){
        let newOpt=document.createElement("option");
        newOpt.innerText=currcode;
        newOpt.value=currcode;
        if(select.name=="from" && currcode=="USD"){
            newOpt.selected="selected";
        }
        else if(select.name=="to" && currcode=="PKR")
        {
            newOpt.selected="selected";
        }
        select.append(newOpt);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });

}

const updateFlag=(element)=>{
    
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
   
};

const selectFrom=document.querySelector("select[name='from']");
const selectTo=document.querySelector("select[name='to']");

btn.addEventListener("click",async (evt)=>{
    evt.preventDefault();

    let amount=input.value;

    if(amount=="" || amount<=0){
        amount=1;
        input.value=1;
    }

    const from=selectFrom.value.toLowerCase();
    const to=selectTo.value.toLowerCase();
    
    try {
        const URL=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`;

        let response=await fetch(URL);
        let data=await response.json();

        let rate=data[from][to];
        let finalAmount=(amount*rate).toFixed(2);
        
        msgBox.innerText=`${amount}  ${from.toUpperCase()} into  =  ${finalAmount} ${to.toUpperCase()}`;

        
    } catch (error) {
        msgBox.innerText = "Error fetching currency data ❌";
        console.error(error);
        
    }




});