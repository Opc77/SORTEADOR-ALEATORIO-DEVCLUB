function generetenumber(){

    const min = Math.ceil (document.querySelector(".input-mim").value)
    const maxi= Math.floor (document.querySelector(".input-max").value)

   const result = Math.floor(Math.random() * (maxi - min + 1) + min); 

alert(result)
}