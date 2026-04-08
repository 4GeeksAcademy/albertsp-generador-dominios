import "bootstrap";
import "./style.css";

  let pronounArray = ['the', 'our','my'];
  let adjArray = ['great', 'big','small'];
  let nounArray = ['jogger', 'racoon'];
  let extArray = ['.com','.es','.io'];


window.onload = function() {

  for (let pron of pronounArray){
    for(let adj of adjArray){
      for(let noun of nounArray){
        for(let ext of extArray){
          let domain = `${pron}${adj}${noun}${ext}`;
          console.log(domain);
          document.body.innerHTML += `<p>${domain}</p>`;
        }
      }
    }
  }
};

  