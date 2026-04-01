document.addEventListener("DOMContentLoaded", () => {
    // ---- 1. SETUP CHAT UI ----
    const modalHTML = `
      <div id="lemonie-chat-modal" class="fixed bottom-6 right-6 w-80 md:w-96 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-[100] transition-all duration-300 transform translate-y-full opacity-0 pointer-events-none" style="max-height: 500px; height: 80vh;">
        <!-- Header -->
        <div class="bg-gradient-to-br from-[#a43c12] to-[#ffb59c] text-white p-4 flex justify-between items-center rounded-t-2xl shadow-sm">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
              <span class="material-symbols-outlined text-white">face_5</span>
            </div>
            <div>
              <h3 class="font-bold font-['Plus_Jakarta_Sans'] text-white">Lemonie AI</h3>
              <p class="text-xs text-white/80 font-medium">Always here for you 🍋</p>
            </div>
          </div>
          <button id="close-chat-btn" class="text-white hover:bg-white/20 p-2 rounded-full transition-colors">
            <span class="material-symbols-outlined font-light">close</span>
          </button>
        </div>
        
        <!-- Messages Area -->
        <div id="chat-messages" class="flex-grow p-4 bg-[#fff9e8] overflow-y-auto flex flex-col gap-4">
          <div class="flex items-start gap-3 w-5/6">
            <div class="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
               <span class="text-lg">🍋</span>
            </div>
            <div class="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm text-[#50462a]">
              Hey Gauri! What's on your mind today?
            </div>
          </div>
        </div>
        
        <!-- Input Area -->
        <div class="p-4 bg-white border-t border-[#f4eedb]">
          <form id="chat-form" class="flex items-center gap-2 bg-[#f4eedb] p-1 pl-4 rounded-full">
            <input type="text" id="chat-input" placeholder="Type your message..." class="flex-grow bg-transparent border-none focus:ring-0 text-sm p-2 outline-none text-[#1e1c11] placeholder-[#827656]" autocomplete="off" />
            <button type="submit" class="w-10 h-10 bg-[#a43c12] text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all outline-none">
              <span class="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const chatModal = document.getElementById("lemonie-chat-modal");
    const closeBtn = document.getElementById("close-chat-btn");
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");
    let chatLoaded = false;

    async function loadChatHistory() {
        if (chatLoaded) return;
        try {
            const res = await fetch("/api/chat");
            const msgs = await res.json();
            msgs.forEach(msg => {
                appendMessage(msg.message, msg.sender);
            });
            chatLoaded = true;
        } catch(e) { console.error("Could not load chat history"); }
    }

    function appendMessage(msg, sender) {
        if (sender === "user") {
            const userMsgHTML = `
              <div class="flex items-start gap-3 w-5/6 self-end justify-end">
                <div class="bg-gradient-to-br from-[#a43c12] to-[#ffb59c] text-white p-3 rounded-2xl rounded-tr-sm shadow-sm text-sm break-words">
                  ${msg}
                </div>
              </div>
            `;
            chatMessages.insertAdjacentHTML('beforeend', userMsgHTML);
        } else {
            const aiReply = `
              <div class="flex items-start gap-3 w-5/6">
                <div class="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0"><span class="text-lg">🍋</span></div>
                <div class="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm text-[#50462a]">
                  ${msg}
                </div>
              </div>
            `;
            chatMessages.insertAdjacentHTML('beforeend', aiReply);
        }
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function openChat() {
        chatModal.classList.remove("translate-y-full", "opacity-0", "pointer-events-none");
        chatModal.classList.add("translate-y-0", "opacity-100", "pointer-events-auto");
        loadChatHistory();
        setTimeout(() => chatInput.focus(), 300);
    }

    function closeChat() {
        chatModal.classList.add("translate-y-full", "opacity-0", "pointer-events-none");
        chatModal.classList.remove("translate-y-0", "opacity-100", "pointer-events-auto");
    }

    closeBtn.addEventListener("click", closeChat);

    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = chatInput.value.trim();
        if (!msg) return;

        appendMessage(msg, "user");
        chatInput.value = '';
        
        // Save to DB
        await fetch("/api/chat", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({sender: "user", message: msg})
        });

        // Simulating AI
        setTimeout(() => {
            const indHTML = `
              <div class="flex items-start gap-3 w-5/6 animate-pulse" id="typing-indicator">
                <div class="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0"><span class="text-lg">🍋</span></div>
                <div class="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1">
                  <div class="w-2 h-2 bg-[#d4c5a1] rounded-full"></div>
                  <div class="w-2 h-2 bg-[#d4c5a1] rounded-full"></div>
                  <div class="w-2 h-2 bg-[#d4c5a1] rounded-full"></div>
                </div>
              </div>
            `;
            chatMessages.insertAdjacentHTML('beforeend', indHTML);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            setTimeout(async () => {
                document.getElementById('typing-indicator').remove();
                
                const responses = [
                    "That's a fantastic idea. Let's start breaking that down into smaller Skill Sprints!",
                    "Haha! I know it can be confusing. Take a breath, we have a plan for exactly this."
                ];
                const randResp = responses[Math.floor(Math.random() * responses.length)];
                
                appendMessage(randResp, "lemonie");
                await fetch("/api/chat", {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({sender: "lemonie", message: randResp})
                });

            }, 1000);
        }, 300);
    });

    // ---- 2. SETUP DYNAMIC TASKS ----
    const taskContainerHTML = document.querySelector('.space-y-4');
    
    async function loadTasks() {
        if (!taskContainerHTML) return;
        try {
            const res = await fetch("/api/tasks");
            const tasks = await res.json();
            
            // Append the fetched tasks as styled DOM nodes
            tasks.forEach(t => {
                const newTaskHTML = `
                <div class="group flex items-center p-5 bg-[#f9f3e1] rounded-lg transition-all hover:scale-[1.01] hover:bg-white hover:shadow-md cursor-pointer border-l-4 border-[#a43c12]">
                  <div class="w-8 h-8 rounded-full border-4 border-[#ffb59c] bg-white mr-4 flex items-center justify-center transition-all">
                    <span class="material-symbols-outlined text-[#a43c12] scale-0 transition-transform">check</span>
                  </div>
                  <div class="flex-grow">
                    <h4 class="font-headline font-bold text-[#1e1c11]">${t.title}</h4>
                    <p class="text-sm text-[#50462a] font-medium">Custom User Task</p>
                  </div>
                </div>`;
                taskContainerHTML.insertAdjacentHTML('afterbegin', newTaskHTML);
            });

            // Reattach interaction listeners to everything
            attachTaskClickListeners();
        } catch(e) { console.log('Err fetching tasks', e); }
    }
    
    function attachTaskClickListeners() {
        const taskItems = document.querySelectorAll('.group.flex.items-center.p-5');
        taskItems.forEach(item => {
            // clear old to prevent double binding
            item.replaceWith(item.cloneNode(true));
        });
        document.querySelectorAll('.group.flex.items-center.p-5').forEach(item => {
            item.addEventListener("click", () => {
                 if (!item.classList.contains('opacity-60')) {
                     item.classList.add('opacity-60', 'bg-[#e8e2d0]/30');
                     item.classList.remove('bg-[#f9f3e1]');
                     const iconSpan = item.querySelector('.material-symbols-outlined');
                     if(iconSpan) iconSpan.classList.add('scale-100');
                     const iconWrapper = item.querySelector('.w-8.h-8');
                     if(iconWrapper) {
                         iconWrapper.classList.add('bg-[#a43c12]');
                         iconWrapper.classList.remove('bg-white');
                         if(iconSpan) {
                             iconSpan.classList.remove('text-[#a43c12]');
                             iconSpan.classList.add('text-white');
                         }
                     }
                     const textHeader = item.querySelector('h4');
                     if(textHeader) textHeader.classList.add('line-through');
                 }
            });
        });
    }

    if (taskContainerHTML) {
        loadTasks();
    } else {
        attachTaskClickListeners();
    }

    // ---- 3. SETUP ALL ACTION BUTTONS ----
    const iterators = [...document.querySelectorAll('a, button')];
    
    iterators.forEach(el => {
        const text = el.innerText ? el.innerText.trim().toLowerCase() : '';
        
        if (text.includes("get started") || text.includes("let's go") || text.includes("continue")) {
            el.addEventListener("click", (e) => {
                e.preventDefault();
                window.location.href = "dashboard.html"; // Default continue flow
            });
        }
        
        if (text.includes("ask lemonie") || text.includes("review insights")) {
            el.addEventListener("click", (e) => {
                e.preventDefault();
                openChat();
                if(text.includes("review insights") && !chatLoaded) {
                     setTimeout(() => {
                         chatInput.value = "Show me my weekly insights please!";
                         chatForm.dispatchEvent(new Event('submit'));
                     }, 600);
                }
            });
        }

        if (text === "dismiss") {
            el.addEventListener("click", (e) => {
                e.preventDefault();
                const card = el.closest('.glass-card') || el.closest('.bg-surface-container-lowest') || el.parentElement;
                if (card) {
                    card.style.transition = 'all 0.4s ease';
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => card.style.display = 'none', 400);
                }
            });
        }
    });

    // Custom Task Button
    const customTaskText = Array.from(document.querySelectorAll('h4')).find(el => el.innerText && el.innerText.trim().toLowerCase() === "custom task");
    if (customTaskText) {
        const customTaskCard = customTaskText.closest('.bg-surface-container-low') || customTaskText.parentElement;
        if (customTaskCard) {
            customTaskCard.style.cursor = "pointer";
            customTaskCard.classList.add("hover:scale-105", "transition-transform");
            customTaskCard.addEventListener("click", async () => {
                 const taskName = prompt("What custom task would you like to add?");
                 if (taskName) {
                     // Save to SQLite via FastAPI
                     await fetch("/api/tasks", {
                         method: "POST",
                         headers: {"Content-Type": "application/json"},
                         body: JSON.stringify({title: taskName})
                     });
                     
                     if (taskContainerHTML) {
                         const newTaskHTML = `
                         <div class="group flex items-center p-5 bg-[#f9f3e1] rounded-lg transition-all hover:scale-[1.01] hover:bg-white hover:shadow-md cursor-pointer border-l-4 border-[#a43c12]">
                           <div class="w-8 h-8 rounded-full border-4 border-[#ffb59c] bg-white mr-4 flex items-center justify-center transition-all">
                             <span class="material-symbols-outlined text-[#a43c12] scale-0 transition-transform">check</span>
                           </div>
                           <div class="flex-grow">
                             <h4 class="font-headline font-bold text-[#1e1c11]">${taskName}</h4>
                             <p class="text-sm text-[#50462a] font-medium">Custom User Task</p>
                           </div>
                         </div>`;
                         taskContainerHTML.insertAdjacentHTML('afterbegin', newTaskHTML);
                         attachTaskClickListeners();
                     } else {
                         alert("Task '" + taskName + "' added successfully!");
                     }
                 }
            });
        }
    }
});
