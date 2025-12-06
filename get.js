async function get() {
  try {
    let data = await fetch("https://maahyarr.github.io/api-COD-/db.json");
    let res = await data.json();

    let getData = "";
    let getDData = "";
    const element = res.get[0];
    getData += `
       
     <div class="w-[92%] h-[10%] mx-auto  text-start flex items-center relative">
            <a class="text-[52px]   font-extrabold text-[white]">Get The Game</a>
            <div
              class="w-full absolute bottom-[-5px] sm:-bottom-2.5 left-0 -right-10 h-px bg-linear-to-r from-gray-400 to-transparent"
            ></div>
          </div>
          <div class="w-[92%] h-[90%] mx-auto  hidden sm:flex justify-around items-end">
            <div class="sm:w-[30%] lg:w-[22%] h-[85%] md:h-[95%] rounded-md  shadow-[0px_8px_12px_0px_rgba(0,0,0,0.5)]   hover:shadow-[0px_12px_20px_0px_rgba(0,0,0,0.6)] transition-all duration-500  ">
                <div class="w-full  h-[76%] rounded-md overflow-hidden">
                <img class="w-full h-full object-cover rounded-md transition-all duration-500 hover:scale-[110%] " src="${element.pic1}" alt="">
                </div>
                <div class="w-full h-[24%] ">
                    <div class="w-[80%] h-full ml-5 flex flex-col justify-around ">
                        <p class="text-[15px] text-gray-100 uppercase font-medium">Call of Duty</p>
                        <h4 class="text-[20px] text-gray-100 uppercase font-extrabold">${element.dec1} </h4>
                        <div class="w-[118px] h-5 ">
                            <img src="../img/Untitled (3).png" alt="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>

            </div>
            <div class="sm:w-[30%] lg:w-[22%] h-[85%] md:h-[95%] rounded-md  shadow-[0px_8px_12px_0px_rgba(0,0,0,0.5)] hover:shadow-[0px_12px_20px_0px_rgba(0,0,0,0.6)] transition-all duration-500">
                <div class="w-full overflow-hidden h-[76%] rounded-md ">
                <img class="w-full h-full object-cover rounded-md transition-all duration-500 hover:scale-[110%]"" src="${element.pic2}" alt="">
                </div>
                <div class="w-full h-[24%] ">
                    <div class="w-[80%] h-full ml-5 flex flex-col justify-around ">
                        <p class="text-[15px] text-gray-100 uppercase font-medium">Call of Duty</p>
                        <h4 class="text-[20px] text-gray-100 uppercase font-extrabold">${element.dec2} </h4>
                        <div class="w-[118px] h-5 ">
                            <img src="../img/Untitled (3).png" alt="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>
            </div>
            <div class="sm:w-[30%] lg:w-[22%] h-[85%] md:h-[95%] rounded-md  shadow-[0px_8px_12px_0px_rgba(0,0,0,0.5)] hover:shadow-[0px_12px_20px_0px_rgba(0,0,0,0.6)] transition-all duration-500">
                <div class="w-full overflow-hidden h-[76%] rounded-md ">
                <img class="w-full h-full object-cover rounded-md transition-all duration-500 hover:scale-[110%]"" src="${element.pic3}" alt="">
                </div>
                <div class="w-full h-[24%] ">
                    <div class="w-[80%] h-full ml-5 flex flex-col justify-around ">
                        <p class="text-[15px] text-gray-100 uppercase font-medium">Call of Duty</p>
                        <h4 class="text-[20px] text-gray-100 uppercase font-extrabold">${element.dec3} </h4>
                        <div class="w-[118px] h-5 ">
                            <img src="../img/Untitled (3).png" alt="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>
            </div>
            <div class="sm:w-[30%] lg:w-[22%] h-[85%] md:h-[95%] rounded-md hidden lg:flex lg:flex-col shadow-[0px_8px_12px_0px_rgba(0,0,0,0.5)] hover:shadow-[0px_12px_20px_0px_rgba(0,0,0,0.6)] transition-all duration-500">
                <div class="w-full overflow-hidden h-[76%] rounded-md ">
                <img class="w-full h-full object-cover rounded-md transition-all duration-500 hover:scale-[110%]"" src="${element.pic4}" alt="">
                </div>
                <div class="w-full h-[24%] ">
                    <div class="w-[80%] h-full ml-5 flex flex-col justify-around ">
                        <p class="text-[15px] text-gray-100 uppercase font-medium">Call of Duty</p>
                        <h4 class="text-[20px] text-gray-100 uppercase font-extrabold">${element.dec4} </h4>
                        <div class="w-[118px] h-5 ">
                            <img src="../img/Untitled (3).png" alt="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>
            </div>
          </div>
          <div class="w-[92%] h-[90%] mx-auto   flex flex-col justify-around sm:hidden ">
            <div class="w-full h-[47%] flex justify-around items-end ">
                <div class="w-[45%] h-[98%] rounded-md  shadow-[0px_8px_12px_0px_rgba(0,0,0,0.5)] hover:shadow-[0px_12px_20px_0px_rgba(0,0,0,0.6)] transition-all duration-500">
                <div class="w-full overflow-hidden h-[76%] rounded-md ">
                <img class="w-full h-full object-cover rounded-md transition-all duration-500 hover:scale-[110%]"" src="${element.pic1}" alt="">
                </div>
                <div class="w-full h-[24%] ">
                    <div class="w-[80%] h-full ml-5 flex flex-col justify-around ">
                        <p class="text-[15px] text-gray-100 uppercase font-medium">Call of Duty</p>
                        <h4 class="text-[20px] text-gray-100 uppercase font-extrabold">${element.dec1} </h4>
                        <div class="w-[118px] h-5 ">
                            <img src="../img/Untitled (3).png" alt="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>

            </div>
            <div class="w-[45%]  h-[98%] rounded-md  shadow-[0px_8px_12px_0px_rgba(0,0,0,0.5)] hover:shadow-[0px_12px_20px_0px_rgba(0,0,0,0.6)] transition-all duration-500">
                <div class="w-full overflow-hidden h-[76%] rounded-md ">
                <img class="w-full h-full object-cover rounded-md transition-all duration-500 hover:scale-[110%]"" src="${element.pic2}" alt="">
                </div>
                <div class="w-full h-[24%] ">
                    <div class="w-[80%] h-full ml-5 flex flex-col justify-around ">
                        <p class="text-[15px] text-gray-100 uppercase font-medium">Call of Duty</p>
                        <h4 class="text-[20px] text-gray-100 uppercase font-extrabold">${element.dec2} </h4>
                        <div class="w-[118px] h-5 ">
                            <img src="../img/Untitled (3).png" alt="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>
            </div>


            </div>
            <div class="w-full h-[47%] flex justify-around items-end ">
                     <div class="w-[45%] h-[98%] rounded-md  shadow-[0px_8px_12px_0px_rgba(0,0,0,0.5)] hover:shadow-[0px_12px_20px_0px_rgba(0,0,0,0.6)] transition-all duration-500">
                <div class="w-full overflow-hidden h-[76%] rounded-md ">
                <img class="w-full h-full object-cover rounded-md transition-all duration-500 hover:scale-[110%]"" src="${element.pic3}" alt="">
                </div>
                <div class="w-full h-[24%] ">
                    <div class="w-[80%] h-full ml-5 flex flex-col justify-around ">
                        <p class="text-[15px] text-gray-100 uppercase font-medium">Call of Duty</p>
                        <h4 class="text-[20px] text-gray-100 uppercase font-extrabold">${element.dec3} </h4>
                        <div class="w-[118px] h-5 ">
                            <img src="../img/Untitled (3).png" alt="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>

            </div>
            <div class="w-[45%]  h-[98%] rounded-md  shadow-[0px_8px_12px_0px_rgba(0,0,0,0.5)] hover:shadow-[0px_12px_20px_0px_rgba(0,0,0,0.6)] transition-all duration-500">
                <div class="w-full overflow-hidden h-[76%] rounded-md ">
                <img class="w-full h-full object-cover rounded-md transition-all duration-500 hover:scale-[110%]"" src="${element.pic4}" alt="">
                </div>
                <div class="w-full h-[24%] ">
                    <div class="w-[80%] h-full ml-5 flex flex-col justify-around ">
                        <p class="text-[15px] text-gray-100 uppercase font-medium">Call of Duty</p>
                        <h4 class="text-[20px] text-gray-100 uppercase font-extrabold">${element.dec4} </h4>
                        <div class="w-[118px] h-5 bg-emerald-100">
                            <img src="../img/Untitled (3).png" alt="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>
            </div>
            </div>
          </div>
      `;
    getDData += `
        
        <div class="w-full h-full  flex justify-center items-center relative mt-[-15px]">
            <a class="py-2 px-5  text-white font-medium border border-gray-400 bg-[#26272a]" href="">See more in store</a>
                <div
              class="w-[32%] absolute bottom-[50%] right-0 h-px bg-linear-to-l from-gray-400 to-transparent"
            ></div>
                <div
              class="w-[32%] absolute bottom-[50%] left-0 -right-20 h-px bg-linear-to-r from-gray-400 to-transparent"
            ></div>
          </div>
    
    
      `;

    const getDiv = document.createElement("div");
    getDiv.id = "get";
    getDiv.className = "w-[full] h-[680px] sm:h-[470px] bg-[#26272a]";

    getDiv.innerHTML = getData;

    const rootElement = document.querySelector("#root");
    rootElement.appendChild(getDiv);
    const getDDiv = document.createElement("div");
    getDDiv.id = "getD";
    getDDiv.className = "w-full h-40 bg-[#26272a]";

    getDDiv.innerHTML = getDData;

    rootElement.appendChild(getDDiv);
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

export default get;
