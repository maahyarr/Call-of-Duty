

      async function fetchMenu() {
  try {
    let data = await fetch("https://maahyarr.github.io/api-COD-/db.json");
    let res = await data.json();
    
    let menuData = "";
    const element = res.menu[0];
      menuData += `
      

      
        <div class="w-[185px] h-full  flex items-center">
          <div class="space-y-1.5 w-8 cursor-pointer group" id="hamburger">
            <div
              class="w-full h-0.5 bg-gray-900 transition-all duration-300"
              id="line1"
            ></div>
            <div
              class="w-full h-0.5 bg-gray-900 transition-all duration-300"
              id="line2"
            ></div>
            <div
              class="w-full h-0.5 bg-gray-900 transition-all duration-300"
              id="line3"
            ></div>
          </div>
          <div class="w-[115px] h-5  ml-2 flex items-center">
            <img
              class="w-full h-full object-cover"
              src="../img/cod-logo.svg"
              alt=""
            />
          </div>
        </div>
        <div class="w-fit h-full ">
          <ul
            class="ps-8 w-full h-full hidden lg:flex gap-8 items-center text-[15px] text-gray-300 uppercase"
          >
            <li><a href="">Games+</a></li>
            <li><a href="">news+</a></li>
            <li><a href="">Store+</a></li>
            <li><a href="">Esports+</a></li>
            <li><a href="">Support+</a></li>
            <li class="hidden xl:flex"><a href="">Xbox Game Pass+</a></li>
          </ul>
        </div>
        <div
          class="w-auto h-full  flex justify-end absolute right-0"
        >
          <div
            class="w-fit h-full  hidden sm:flex items-center gap-2 mr-3 text-white"
          >
            <i class="fas fa-user"></i>
            <span>Login</span>
          </div>
          <div class="w-fit h-full  flex justify-end items-center mr-2">
            <a class="px-4 py-2 bg-[#1560e0] text-white" href="">Get Black Ops 7</a>
          </div>
        </div>
      
    
      `;
   
    
    
    const menuDiv = document.createElement("div");
    menuDiv.id = "men";
    menuDiv.className = "w-[92%]  h-12 bg-gray-600 opacity-70 flex absolute left-[50%] translate-x-[-50%]  top-5";
    
 
    
   
    menuDiv.innerHTML=menuData
    
    
    const rootElement = document.querySelector("#root");
    rootElement.appendChild(menuDiv);
    
    const hamburger = document.getElementById('hamburger');
const line1 = document.getElementById('line1');
const line2 = document.getElementById('line2');
const line3 = document.getElementById('line3');

let isOpen = false;

hamburger.addEventListener('click', () => {
  isOpen = !isOpen;
  
  if (isOpen) {
    
    line1.classList.add('rotate-45', 'translate-y-2');
    line2.classList.add('opacity-0');
    line3.classList.add('-rotate-45', '-translate-y-2');
  } else {
    
    line1.classList.remove('rotate-45', 'translate-y-2');
    line2.classList.remove('opacity-0');
    line3.classList.remove('-rotate-45', '-translate-y-2');
  }
});
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

export default fetchMenu;