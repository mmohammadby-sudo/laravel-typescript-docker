var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
document.addEventListener("DOMContentLoaded", () => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d;
    const welcome = document.getElementById("welcome");
    const title = document.getElementById("title");
    const summary = document.getElementById("summary");
    const locationText = document.getElementById("location");
    const skillsList = document.getElementById("skills");
    const experienceList = document.getElementById("experience-list");
    const interestsList = document.getElementById("interests-list");
    const education = document.getElementById("education-list");
    try {
        const id = localStorage.getItem("id");
        const response = yield fetch("http://127.0.0.1:8000/api/getUser/" + id);
        if (!response.ok)
            throw new Error("Failed to fetch user data");
        const user = yield response.json();
        welcome.innerText = user.name;
        title.innerText = user.title;
        summary.innerText = user.summary;
        locationText.innerText = `${user.location} `;
        if (skillsList)
            skillsList.innerHTML = '';
        if (experienceList)
            experienceList.innerHTML = '';
        if (interestsList)
            interestsList.innerHTML = '';
        //skills section
        (_a = user.skills) === null || _a === void 0 ? void 0 : _a.forEach(skill => {
            const li = document.createElement("li");
            li.className = "bg-blue/20 hover:bg-gray/30 transition border border-white/30 text-white px-6 py-2 rounded-full font-semibold shadow-sm cursor-default";
            li.textContent = skill.name;
            skillsList === null || skillsList === void 0 ? void 0 : skillsList.appendChild(li);
        });
        //education section 
        (_b = user.education) === null || _b === void 0 ? void 0 : _b.forEach(edu => {
            const card = document.createElement("div");
            card.className = "bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl hover:bg-white/15 transition-all duration-300";
            card.innerHTML = `
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
         <div class="bg-green-500/20 text-green-400 p-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
    </div>
      <span class="text-xs font-bold text-gray-300 bg-black/20 px-3 py-1 rounded-full border border-white/10 uppercase tracking-tighter">
        ${edu.year}
        </span>
    </div>

    <h4 class="text-xl font-bold text-white mb-1 leading-tight">${edu.degree}</h4>
   <p class="text-green-300 font-medium text-sm tracking-wide uppercase italic">
       ${edu.institution}
     </p>
  `;
            education === null || education === void 0 ? void 0 : education.appendChild(card);
        });
        //experiences section
        (_c = user.experiences) === null || _c === void 0 ? void 0 : _c.forEach(ex => {
            const card = document.createElement("div");
            card.className = "bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl hover:bg-white/15 transition-all duration-300";
            card.innerHTML = `
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
      <div>
        <h4 class="text-2xl font-bold text-white">${ex.title}</h4>
        <p class="text-green-400 font-medium">${ex.company}</p>
      </div>
      <span class="mt-2 md:mt-0 px-3 py-1 bg-black/20 rounded-full text-xs font-bold text-white border border-white/10">
        ${ex.period}
      </span>
    </div>
    <p class="text-gray-200 text-sm leading-relaxed border-t border-white/10 pt-4">
      ${ex.description}
    </p>
  `;
            experienceList === null || experienceList === void 0 ? void 0 : experienceList.appendChild(card);
        });
        //interests section
        (_d = user.interests) === null || _d === void 0 ? void 0 : _d.forEach(item => {
            const card = document.createElement("div");
            card.className = "flex-1 min-w-[300px] bg-white border-b-4  text-[#002237] p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between";
            card.innerHTML = `
    <div>
     <div class="text-[#002237] mb-4">
  <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
  </svg>
</div>
      <h4 class="text-xl font-extrabold text-slate-800 leading-tight">
        ${item.description}
      </h4>
    </div>
 
  `;
            interestsList === null || interestsList === void 0 ? void 0 : interestsList.appendChild(card);
        });
    }
    catch (error) {
        console.error("API Error:", error);
        if (welcome)
            welcome.innerText = "Profile Unavailable";
    }
}));
export {};
//# sourceMappingURL=welcome.js.map