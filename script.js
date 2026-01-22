let response;
let link='https://v2.jokeapi.dev/joke';
let values="";



async function getJoke(event) {
event.preventDefault();

const mode=document.querySelector('input[name="categoryMode"]:checked').Value;
let category="Any";

if(mode==="Custom"){
    const checkedCats=[...document.querySelectorAll('cat:checked')].map(c=>c.value);


    if(checkedCats.length===0){
        alert("select at least one category");
        return;
    }
  category=checkedCats.join(",")
}  



const flags=[...document.querySelectorAll('.flag:checked')].map(f=>f.value).join(",");


      const type = document.querySelector('input[name="type"]:checked').value;


const amt=document.getElementById('amount').value;



let url=`https://v2.jokeapi.dev/joke/${category}?type=${type}&amount=${amt}`

    if (flags) {
         url += `&blacklistFlags=${flags}`;
    }
  fetch(url)
    .then(res => res.json())
    .then(data => {
        let result = "";

        
        if (data.type === "single") {
            result = data.joke;
        } 
        else if (data.type === "twopart") {
            result = data.setup + "\n\n" + data.delivery;
        }

       
        if (data.jokes) {
            result = data.jokes.map((j, i) => {
                return j.type === "single"
                    ? `${i + 1}. ${j.joke} `
                    : `${i + 1}. ${j.setup}\n${j.delivery}`;
            }).join("\n\n");
        }

        
     resultE1= document.getElementById("contain");
            
              resultE1.innerHTML="";
       
    
        console.log(result);
      //  document.getElementById("result").innerText = result;
     
     // document.getElementById("contain".textContent=result;


         resultE1.innerHTML=`<h2>JOKE</h2>
        <br> <pre>${result}</pre>`;

        resultE1.classList.add("joke");

      // document.getElementById("contain").style.backgroundColor='#FFBF34';
     

         console.log(  document.getElementById("contain"))
    });

}