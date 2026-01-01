 const sidebar=document.getElementById("sidebar");
    const menubtn=document.getElementById("menubtn");

    function sidebartoggle() {
        sidebar.classList.toggle("left-0")
        sidebar.classList.toggle("translate-x-[-100%]");

  
    }
    menubtn.addEventListener("click",sidebartoggle);

      document.addEventListener("click",(e)=>{
    if(!sidebar.contains(e.target) && !menubtn.contains(e.target)){
        sidebar.classList.add("translate-x-[-100%]");
        sidebar.classList.remove("left-0");

    
    }
})