async function bgVid() {
  try {
    let data = await fetch("https://maahyarr.github.io/api-COD-/db.json");
    let res = await data.json();

    let bgVidData = "";
    const element = res.bgVid[0];
    bgVidData += `
       
      <div
        class="w-1/2 h-[300px]  absolute top-[350px] md:top-[480px] flex flex-col items-center"
      >
        <div class="w-[70%] h-[110px] ">
          <img src="${element.svg}" alt="" />
        </div>
        <div class="w-full h-[110px] 
          text-center">
          <p class="text-[16px] -mt-5 sm:text-[20px] sm:mt-3 text-[white] ">${element.p}</p>
        </div>
        <div class="flex justify-center">
          <a class="py-3 px-6 bg-[#1560e0] text-[15px] text-[white] hover:bg-[#3396fe] transition-all duration-300 ease-in-out" href="">${element.button}</a>
        </div>
      </div>
      `;

    const bgDiv = document.createElement("div");
    bgDiv.id = "bgVid";
    bgDiv.className = "w-full h-[700px] md:h-[890px]  flex justify-center";
    bgDiv.style.background =
      "white url('/img/ezgif-54d1f06fd4b6e84e.gif') no-repeat center center";
    bgDiv.style.backgroundSize = "cover";

    bgDiv.innerHTML = bgVidData;

    const rootElement = document.querySelector("#root");
    rootElement.appendChild(bgDiv);
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

export default bgVid;
