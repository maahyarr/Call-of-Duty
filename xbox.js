async function xbox() {
  try {
    let data = await fetch("https://maahyarr.github.io/api-COD-/db.json");
    let res = await data.json();

    let xboxData = "";
    const element = res.xbox[0];
    xboxData += `
       
      <div class="w-[95%] lg:w-[85%] md:h-full  mx-auto flex flex-col items-center md:flex-row justify-center">
          <div class=" md:w-[20%] md:h-full flex justify-center items-center">
            <div class="w-[172px] h-10 md:w-[80%] md:h-[60%] mb-2 mt-3.5 md:mb-0  ">
              <img class="w-full h-full" src="${element.svg}" alt="">
            </div>
          </div>
          <div class="w-full md:w-[50%] h-full mb-3 md:mb-0 text-[white] text-[16px] text-center flex justify-center items-center">
            <p>${element.p}</p>
          </div>
            <div class="w-full md:w-[20%] h-full flex justify-center items-center">
            
              <a class="py-3 px-6 bg-[#107c10] text-[15px] text-[white]  shadow-[0px_4px_4px_0px_rgba(0,0,0,0.2)]" href="">${element.button}</a>
            </div>
          
        </div>
      `;

    const xboxDiv = document.createElement("div");
    xboxDiv.id = "xbox";
    xboxDiv.className =
      "w-full h-fit md:h-[100px]  bg-[#26272a]";

    xboxDiv.innerHTML = xboxData;

    const rootElement = document.querySelector("#root");
    rootElement.appendChild(xboxDiv);
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

export default xbox;
