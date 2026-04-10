
function displayResult(){
    let name=document.getElementById("name").value;
    let m=parseInt(document.getElementById("m").value);
    let e=parseInt(document.getElementById("e").value);
    let s=parseInt(document.getElementById("s").value);
    let c=parseInt(document.getElementById("c").value);
    let u=parseInt(document.getElementById("u").value);
    let obt= m+e+s+c+u
    let percent= (obt/500)*100
    
    
    document.getElementById("h3").innerHTML= name+ " got " +percent+ "%";

}