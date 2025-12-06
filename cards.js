        async function cards() {
  try {
    let data = await fetch("https://maahyarr.github.io/api-COD-/db.json");
    let res = await data.json();

    let cardsData = "";
    const element = res.cards[0];
    const news = element.news || [];
    
    const newsItem = news[0];
    let newsHTML=`
    
    <div class="w-[92%] mx-auto lg:-mt-5 h-[1030px] sm:h-[1160px] md:h-[1460px] lg:w-[32%] lg:h-auto lg:ml-4 ">
          <div class="w-full h-[8%] sm:h-[10%] text-start relative">
            <a class="text-[52px]   font-extrabold text-[white]">News</a>
            <div
              class="w-full absolute bottom-[12%] left-0 -right-10 h-px bg-linear-to-r from-gray-400 to-transparent"
            ></div>
          </div>
          <div class="lg:w-full lg:h-[40%] md:h-auto lg:mt[15%]">
            <div class="w-full  border border-gray-600 overflow-hidden">
              <img
                class="w-full h-full object-cover transition-all duration-500 hover:scale-[110%]"
                src="../img/BO7-SEASON-01-ANNOUNCEMENT-TOUT (1).jpg"
                alt=""
              />
            </div>
            <div class="w-full h-[26%] relative">
              <a class="text-[white] text-[28px] font-sans font-medium" href="">
                Black Ops 7 Season 01: Complete Intel
              </a>
              <a
                class="py-0.5 px-2 bg-gray-400 text-[12px] absolute left-[1%] bottom-[-25px] sm:bottom-[-23px]"
                href=""
                >BO7</a
              >
              <a
                class="py-0.5 px-2 bg-gray-400 text-[12px] absolute left-[12%] lg:left-[12.5%] bottom-[-25px] sm:bottom-[-23px]"
                href=""
              >
                WZ</a
              >
              <span
                class="font-bold text-[white] text-[12px] absolute right-[4%] bottom-[-25px] sm:bottom-[-23px]"
                >7 days ago</span
              >
            </div>
          </div>
          <div class="h-[40%] flex flex-col mt-10 lg:mt-0 justify-around lg:w-full lg:h-[40%] ">
            <div class="w-full h-[25%] flex justify-around">
              <div class="w-[30%] h-full overflow-hidden">
                <img
                  class="w-full h-full object-cover lg:object-contain transition-all duration-500 hover:scale-[110%]"
                  src="../img/BO7-ANTI-TOX-TOUT.jpg"
                  alt=""
                />
              </div>
              <div class="w-[60%] h-full relative">
                <a class="text-[16px] text-white" href="">
                  Call of Duty brings new and returning accessibility
                  settings...
                </a>
                <a class="py-0.5 px-2 bg-gray-400 text-[12px]" href=""> WZ</a>
                <span class="font-bold text-[#d4caca] text-[12px]"
                  >7 days ago</span
                >
                <div
              class="w-[160%] absolute bottom-[-15%] left-[-60%] -right-20 h-px bg-linear-to-r from-gray-400 to-transparent"
            >
          </div>
                <div
              class="w-[160%] absolute top-[-15%] lg:top-[-2%]  left-[-60%] -right-20 h-px bg-linear-to-r from-gray-400 to-transparent"
            >
          </div>
              </div>
            </div>
            <div class="w-full h-[25%] flex justify-around">
              <div class="w-[30%] h-full relative overflow-hidden">
               
                <img
                  class="w-full h-full object-cover lg:object-contain transition-all duration-500 hover:scale-[110%]"
                  src="../img/BO7-LAUNCH-TOUT.jpg"
                  alt=""
                />
              </div>
              <div class="w-[60%] h-full relative">
                <a class="text-[16px] text-white" href="">
                  Call of Duty brings new and returning accessibility
                  settings...
                </a>
                <a class="py-0.5 px-2 bg-gray-400 text-[12px]" href=""> WZ</a>
                <span class="font-bold text-[#d4caca] text-[12px]"
                  >7 days ago</span
                >
                  <div
              class="w-[160%] absolute bottom-[-15%] left-[-60%] -right-20 h-px bg-linear-to-r from-gray-400 to-transparent"
            ></div>
              </div>
            </div>
            <div class="w-full h-[25%] flex justify-around">
              <div class="w-[30%] h-full overflow-hidden">
                <img
                  class="w-full h-full object-cover lg:object-contain transition-all duration-500 hover:scale-[110%]"
                  src="../img/COD-BO7-ACC-FEAT-TOUT.jpg"
                  alt=""
                />
              </div>
              <div class="w-[60%] h-full">
                <a class="text-[16px] text-white" href="">
                  Call of Duty brings new and returning accessibility
                  settings...
                </a>
                <a class="py-0.5 px-2 bg-gray-400 text-[12px]" href=""> WZ</a>
                <span class="font-bold text-[#d4caca] text-[12px]"
                  >7 days ago</span
                >
              </div>
            </div>
          </div>
          <div class="w-full h-[10%]  flex justify-center items-center relative">
            <a class="py-2 px-5  text-white font-medium border border-gray-400 bg-[#26272a]" href="">Get More News</a>
                <div
              class="w-[32%] absolute bottom-[50%] right-0 h-px bg-linear-to-l from-gray-400 to-transparent"
            ></div>
                <div
              class="w-[32%] absolute bottom-[50%] left-0 -right-20 h-px bg-linear-to-r from-gray-400 to-transparent"
            ></div>
          </div>
        </div>
        
    `
    cardsData += `
       <div class="sm:w-full h-[1540px] sm:h-auto lg:w-[60%] lg:flex lg:flex-col lg:mr-4">
          <div class="w-[92%] mx-auto mb-[14%] sm:mb-[10%]">
            <div class="w-full h-[500px]  sm:h-auto  border overflow-hidden  border-gray-600 relative">
              <div class="w-[70%] absolute left-[5%] bottom-[5%] z-10">
                <div class="w-full">
                  <img src="${element.svg1}" alt="" />
                </div>
                <div class="w-full h-[25%]">
                  <h1 class="text-[36px] font-extrabold text-[white] wrap-break-word">
                    ${element.title1}
                  </h1>
                </div>
                <div class="w-full h-[25%]">
                  <p class="text-[gray] font-semibold">${element.p1}</p>
                </div>
                <div class="w-full h-[25%] mt-2">
                  <a class="text-[white] font-semibold"
                    >${element.b1} <i class="fas fa-chevron-right"></i
                  ></a>
                </div>
              </div>
              <img
                class="w-full h-full object-cover object-bottom-right transition-all duration-500 hover:scale-[110%] "
                src="../img/COD-HP_Primary-Tout_S6_Desktop-LG.webp"
                alt=""
              />
            </div>
          </div>
          <div class="w-[92%] h-auto sm:h-auto sm:flex sm:justify-between mx-auto -mt-10">
            <div
              class="w-full h-[450px] overflow-hidden mb-14 sm:mb-0 sm:w-[47%] sm:max-h-[340px] bg-emerald-700 relative flex justify-center border border-gray-600"
            >
              <div class="w-[85%] absolute left-[5%] bottom-[12%] z-10">
                <div class=" ">
                  <p class="text-[white] font-semibold">${element.p3}</p>
                </div>
                <div class="w-full">
                  <h1 class="text-[30px] font-extrabold text-[white] wrap-break-word">
                    ${element.title3}
                  </h1>
                </div>

                <div class="w-full">
                  <a class="text-[white] text-[12px] font-semibold"
                    >${element.b3} <i class="fas fa-chevron-right"></i
                  ></a>
                </div>
              </div>
              <img
                class="w-full h-full object-cover transition-all duration-500 hover:scale-[110%]"
                src="../img/COD-HP_Secondary-Tout_WZ_S6.webp"
                alt=""
              />
            </div>
            <div class="w-full h-[450px] overflow-hidden sm:w-[47%] sm:max-h-[340px] relative border border-gray-600">
              <div class="w-[85%] absolute left-[5%] bottom-[12%] z-10">
                <div class=" ">
                  <p class="text-[white] font-semibold">${element.p2}</p>
                </div>
                <div class="w-full">
                  <a class="text-[30px] font-extrabold text-[white] wrap-break-word">
                    ${element.title2}${element.title2}
                  </a>
                </div>

                <div class="w-full">
                  <a class="text-[white] text-[12px] font-semibold"
                    >${element.b2} <i class="fas fa-chevron-right"></i
                  ></a>
                </div>
              </div>
              <img
                class="w-full h-full object-cover transition-all duration-500 hover:scale-[110%]"
                src="../img/COD-HP_Secondary-Tout_WZ_The-Haunting.webp"
                alt=""
              />
            </div>
          </div>
        </div>
        ${newsHTML}
     
      `;

    const cardsDiv = document.createElement("div");
    cardsDiv.id = "cards";
    cardsDiv.className =
      "w-full min-h-[880px] mt-6 lg:flex lg:justify-center bg-[#26272a] overflow-hidden lg:overflow-visible";

    cardsDiv.innerHTML = cardsData;

    const rootElement = document.querySelector("#root");
    rootElement.appendChild(cardsDiv);
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

export default cards;