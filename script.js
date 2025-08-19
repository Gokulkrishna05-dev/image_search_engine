let accesskey="KQrd5ItFPnxMzOwKJ-JNyP9EBH0It5t6ZHsiY2SWkJc";
let input=document.getElementById("input")
let div=document.getElementById("img-div")
let show_btn=document.getElementById("show_btn")
let sh_btn=document.getElementById("sh_btn")
let i=0
let j=1
function btn(){
    let val=input.value
if(val!==""){
    div.innerHTML=""
   fetch(`https://api.unsplash.com/search/photos?query=${val}&page=${j}&per_page=9&client_id=${accesskey}`)
.then((val)=>{
    return val.json()
}).then(val=>{
   val.results.forEach((e)=>{
    console.log(e.urls.raw)
    let img=document.createElement("img")
    let img_div=document.createElement("div")
    img_div.classList.add("div")
    img.src=e.urls.raw
    img_div.append(img)
    div.append(img_div)
    img.classList.add("img")
   })
   sh_btn.style.display="block"
   sh_btn.onclick= show
})
}
else{
    alert("Enter something")
}
}

function show(){
    let val=input.value
    j++
    fetch(`https://api.unsplash.com/search/photos?query=${val}&page=${j}&per_page=9&client_id=${accesskey}`)
.then((val)=>{
    return val.json()
}).then(val=>{
   val.results.forEach((e)=>{
    console.log(e.urls.raw)
    let img=document.createElement("img")
    let img_div=document.createElement("div")
    img_div.classList.add("div")
    img.src=e.urls.raw
    img_div.append(img)
    div.append(img_div)
    img.classList.add("img")
   })
   sh_btn.style.display="block"
   sh_btn.onclick= show
})
}