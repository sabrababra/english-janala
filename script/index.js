const manageSpinner = (status) => {
  if (status === true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

const levelNameData = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => {
      displayLevelData(json.data);
    });
};

const displayLevelData = (lessons) => {
  const levelNameContainer = document.getElementById("level-name-container");
  for (lesson of lessons) {
    console.log();
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
       <button
       id="btn-level-${lesson.level_no}"
       onclick='loadLevelWord(${lesson.level_no})'
       class='btn btn-outline text-[#422AD5] hover:text-white hover:bg-[#422AD5] lesson-btn'>
              <i class='fa-solid fa-book-open'></i>
              Lesson-${lesson.level_no}
            </button>
       `;
    levelNameContainer.appendChild(btnDiv);
  }
};

const removeActive = () => {
  const lessonBtn = document.querySelectorAll(".lesson-btn");
  lessonBtn.forEach((btn) => {
    btn.classList.remove("active");
  });
};

const loadLevelWord = (level) => {
  manageSpinner(true);
  fetch(`https://openapi.programming-hero.com/api/level/${level}`)
    .then((res) => res.json())
    .then((json) => {
      removeActive();
      const btnId = document.getElementById(`btn-level-${level}`);
      btnId.classList.add("active");
      displayLoadLevelWord(json.data);
    });
};

const displayLoadLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerText = "";
  if (words.length === 0) {
    const div = document.createElement("div");
    div.innerHTML = `
       
            <img class="w-5/12 mx-auto" src="./assets/image 1.png" alt="" />
            <p class="font-bangla text-[13px] text-[#79716B]">
              এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
            </p>
            <h3 class="text-[34px] font-medium text-[#292524]">
              <span class="font-bangla">নেক্সট</span> Lesson <span class="font-bangla">এ যান</span> 
            </h3>
          
        `;

    wordContainer.appendChild(div);
  } else {
    for (word of words) {
      const div = document.createElement("div");
      div.innerHTML = `
       
        <div 
         onclick="loadWordsDetails(${word.id})"
        class="bg-[#FFFFFF] rounded-[12px] px-10 py-5  text-center space-y-2">
            <h4 class="text-[32px] font-bold text-[#000000]">${word.word ? word.word : "No word"}</h4>
            <p class="text-[20px] font-medium text-[#000000]">
              Meaning /Pronounciation
            </p>
            <h4 class="text-[32px] font-semibold text-[#18181B] font-bangla">
             "${word.meaning}/${word.pronunciation}"
            </h4>
            <div class="flex items-center justify-between">
              <button class="bg-[rgb(26,145,255,10%)] px-3 py-2 rounded-[5px]">
                <i class="fa-solid fa-circle-exclamation text-[#374957]"></i>
              </button>
              <button class="bg-[rgb(26,145,255,10%)] px-3 py-2 rounded-[5px]">
                <i class="fa-solid fa-volume-low text-[#374957]"></i>
              </button>
            </div>
          </div>
        `;

      wordContainer.appendChild(div);
    }
  }
  manageSpinner(false);
};

const loadWordsDetails = async (id) => {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/word/${id}`,
  );
  const details = await res.json();
  displayWordDetails(details.data);
};

const displayWordDetails = (detail) => {
  console.log(detail);
  const modalMake = document.getElementById("modal");
  modalMake.innerHTML = `
   <h3 class="text-[36px] font-semibold">
            ${detail.word} (<i class="fa-solid fa-microphone"></i>:
            <span class="font-bangla">${detail.meaning}</span>)
          </h3>
          <div class="space-y-1">
            <p class="text-[24px] font-semibold">Meaning</p>
            <p class="text-[24px] font-medium font-bangla">${detail.meaning}</p>
          </div>
          <div class="space-y-1">
            <p class="font-semibold text-[24px]">Example</p>
            <p class="text-[24px]">${detail.sentence}</p>

            </div>
            <div class="space-y-1">
              <p class="font-medium font-bangla text-[24px] ">সমার্থক শব্দ গুলো</p>
              <div class="flex justify-start items-center gap-3">
              ${detail.synonyms.map((synonym) => `<button class="text-[20px] bg-[#EDF7FF] rounded-[6px] px-[20px] py-[6px]">${synonym}</button>`).join("")}
               
              </div>
            </div>

          </div>
          <div class="modal-action flex justify-start">
          <form method="dialog">
          <button class="text-[24px] font-medium bg-[#422AD5] rounded-[12px] btn text-white px-[20px] py-[30px]">Complete Learning</button>
          </form>
          </div>
  `;

  document.getElementById("my_modal_5").showModal();
};


document.getElementById('search-btn').addEventListener("click",()=>{
  removeActive();
  const searchValue=document.getElementById('input-text').value.trim().toLowerCase();

  
  fetch('https://openapi.programming-hero.com/api/words/all')
  .then(res=>res.json())
  .then(json=>{
    const allData=json.data;
    const filterData=allData.filter((word)=>word.word.toLowerCase().includes(searchValue))

    displayLoadLevelWord(filterData);
  })
  
})

levelNameData();
