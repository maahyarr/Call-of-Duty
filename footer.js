async function footer() {
  try {
    let data = await fetch("https://maahyarr.github.io/api-COD-/db.json");
    let res = await data.json();

    let footerData = "";
    const element = res.footer[0];
    footerData += `
       
    <div class="w-[88%] lg:w-[82%] min-h-[570px] ">
            <div class="w-full h-auto  ">
                <ul class="w-[90%] h-full py-6 mx-auto flex-wrap   flex flex-col md:flex-row justify-evenly gap-4 md:gap-1 items-center text-[15px] text-gray-200 uppercase relative">
                    <li class="w-fit"><a href="">Legal</a></li>
                    <span class="hidden md:inline">|</span>
                    <li class="w-fit"><a href="">Terms of Use</a></li>
                    <span class="hidden md:inline">|</span>
                    <li class="w-fit"><a href="">Privacy Policy</a></li>
                    <span class="hidden md:inline">|</span>
                    <li class="w-fit"><a href="">Careers</a></li>
                    <span class="hidden md:inline">|</span>
                    <li class="w-fit"><a href="">Cookie Policy</a></li>
                    <span class="hidden md:inline">|</span>
                    <li class="w-fit"><a href="">Support</a></li>
                    <span class="hidden md:inline">|</span>
                    <li class="w-fit"><a href="">Code of Conduct</a></li>
                    <span class="hidden md:inline">|</span>
                    <li class="w-fit"><a href="">Your Privacy Choices</a></li>
                       <div
              class="w-[50%] absolute bottom-[5%] right-0 h-px bg-linear-to-r from-gray-400 to-transparent"
            ></div>
                <div
              class="w-[50%] absolute bottom-[5%] left-0 -right-20 h-px bg-linear-to-l from-gray-400 to-transparent"
            ></div>
                </ul>
            </div>
            <div class="w-full h-auto  flex items-center">
               <ul class="w-full h-auto  mx-auto  
           flex flex-wrap justify-center gap-10 py-10 relative">
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/activision-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/atvi-shanghai-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/beenox-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/demonware-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/digital-legends-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/high-moon-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/infinity-ward-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/raven-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/shg-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/solid-state-logo.png" alt=""></a></li>
                    <li class="w-[115px] h-[42px] "><a href=""><img class="w-full h-full object-contain" src="../img/New folder/treyarch-logo.png" alt=""></a></li>
                             <div
              class="w-[50%] absolute bottom-[5%] right-0 h-px bg-linear-to-r from-gray-400 to-transparent"
            ></div>
                <div
              class="w-[50%] absolute bottom-[5%] left-0 -right-20 h-px bg-linear-to-l from-gray-400 to-transparent"
            ></div>
                </ul>
            </div>
            <div class="w-full h-auto  flex justify-center items-center">
                <div class="w-[350px] h-auto  text-center flex flex-col gap-8  py-3">
                    <div class="w-full h-[105px] flex justify-around">
                        <div class="w-[78px] h-full">
                            <img src="../img/Privacy_Certified_Globe_color_2022.png" alt="">
                        </div>
                        <div class="w-[178px] h-full">
                            <img src="../img/cod-hub-esrb-en.png" alt="">
                        </div>
                        
                    </div>
                    <p class="text-[14px] text-gray-200">©/TM/® 2025 Activision Publishing, Inc.</p>
                    <div>
                        <a class="py-3 px-6  text-gray-200 font-medium border border-gray-500 bg-[#26272a]" href="">Cookie Settings</a>
                    </div>
                    <div class="w-[22px] h-3 mx-auto">
                        <img src="../img/flagLOgo.png" alt="">
                    </div>
                    
                </div>
            </div>
        </div>
      `;

    const footerDiv = document.createElement("div");
    footerDiv.id = "footer";
    footerDiv.className =
      "w-full min-h-[670px] bg-black flex items-center justify-center";

    footerDiv.innerHTML = footerData;

    const rootElement = document.querySelector("#root");
    rootElement.appendChild(footerDiv);
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

export default footer;
