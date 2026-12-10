const x =  document.getElementsByTagName("noExiste");
console.log(x);
if (x) console.log(x.textContent);
console.log(x?.textContent);