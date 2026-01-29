<template>
  <div
    class="relative flex h-screen w-full flex-col bg-gradient-to-br from-[#111218] to-[#1e1e2d] dark overflow-hidden"
  >
    <!-- Top Navigation Bar (Integrated Match Info) -->
    <header
      class="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-10 py-4 bg-background-dark/50 backdrop-blur-md"
    >
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2 text-primary">
          <span class="material-symbols-outlined text-3xl">chess</span>
          <h2 class="text-white text-xl font-bold tracking-tight">
            GLORY <span class="text-primary">ACADEMY</span>
          </h2>
        </div>
      </div>
      <!-- Global Match Title/Mode -->
      <div class="hidden lg:flex flex-col items-center">
        <span class="text-xs uppercase tracking-[0.2em] text-slate-500 font-semibold"
          >L3 SOD Multiplayer Game</span
        >
        <span class="text-sm text-white/80">Player 1 vs. Player 2</span>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex gap-2">
          <button
            class="flex items-center justify-center rounded-lg h-10 w-10 bg-white/5 hover:bg-white/10 text-white transition-colors"
          >
            <span class="material-symbols-outlined">settings</span>
          </button>
        </div>
      </div>
    </header>
    <main class="flex flex-1 overflow-hidden">
      <!-- Sidebar Navigation -->
      <aside
        class="w-20 lg:w-64 border-r border-white/10 bg-background-dark/30 flex flex-col justify-between p-4"
      >
        <div class="flex flex-col gap-6">
          <div class="flex flex-col gap-2">
            <div
              class="flex items-center gap-3 px-3 py-3 rounded-xl bg-primary text-white shadow-lg shadow-primary/20 cursor-pointer"
            >
              <span class="material-symbols-outlined">play_circle</span>
              <p class="hidden lg:block text-sm font-semibold">Active Game</p>
            </div>
            <div
              class="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
            >
              <span class="material-symbols-outlined">analytics</span>
              <p class="hidden lg:block text-sm font-medium">Post-Match</p>
            </div>
            <div
              class="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
            >
              <span class="material-symbols-outlined">school</span>
              <p class="hidden lg:block text-sm font-medium">Puzzles</p>
            </div>
            <div
              class="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
            >
              <span class="material-symbols-outlined">group</span>
              <p class="hidden lg:block text-sm font-medium">Friends</p>
            </div>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <div
            class="flex items-center gap-3 px-3 py-3 rounded-xl text-red-400 hover:bg-red-400/10 cursor-pointer transition-all"
          >
            <span class="material-symbols-outlined">flag</span>
            <p class="hidden lg:block text-sm font-medium">Resign</p>
          </div>
        </div>
      </aside>
      <!-- Main Game Area -->
      <div class="flex-1 flex flex-col items-center justify-center p-8 relative">
       
        <!-- Chessboard Container -->
        <div
          class="relative bg-[#2d1e12] p-4 rounded-xl shadow-2xl border-4 border-[#3d2b1a]"
        >
          <!-- Chess Board -->
          <div
            class="chess-board-grid w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] md:w-[600px] md:h-[600px] border-2 border-[#1e140b] shadow-inner"
          >
            <!-- Simplified Chessboard Generation Logic in CSS/HTML structure -->
            <!-- Row 8 (Top) -->
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <!-- Row 7 -->
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <!-- Row 6 -->
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <!-- Row 5 -->
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <!-- Row 4 -->
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <!-- Row 3 -->
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <!-- Row 2 -->
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <!-- Row 1 -->
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
            <div class="square-walnut"></div>
            <div class="square-ivory"></div>
          </div>
        </div>
        <!-- Bottom Player (User) -->
        <div class="flex items-center justify-between w-full max-w-[600px] mt-6 px-4">
          <div class="flex items-center gap-4">
            <div class="relative">
              <div
                class="bg-center bg-no-repeat aspect-square bg-cover rounded-xl size-14 border-2 border-primary shadow-[0_0_15px_rgba(19,55,236,0.3)]"
                data-alt="Anish Giri profile photo"
                style="
                  background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDCrfPe4rmZ2rFMrXosl3GAx9IBUkg-RUKSTvwc7JuUAJYWOzf4seCGGppA6r30dJLgSLJaQVN2WjYIMX-F2AkT2eJ38vR-ZPQvEn0-VLj0983FaXcQFiWUAinQklEZZXehMkqwScnNH8t4-ES92jphbCLmrxgDffpb-25hDvxtsQLbvP3KDak4MCEfhfpTDFW9x3N_xHX6HYd9Z6bvjQfv8W9Kp1dWRJz4ENqW3Nd3saXOC8APGLBkgKx6Ausk-V9dP9m5OFrcPBw');
                "
              ></div>
              <div
                class="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-background-dark"
              >
                YOU
              </div>
            </div>
            
          </div>
          <div class="flex flex-col items-end">
            <div
              class="bg-primary px-4 py-2 rounded-xl shadow-lg shadow-primary/30 min-w-[100px] text-center border border-white/20"
            >
              <p class="text-white font-mono text-2xl font-bold tracking-wider">05:42</p>
            </div>
            <span
              class="text-[10px] uppercase tracking-widest text-primary font-black mt-1"
              >Your Turn</span
            >
          </div>
        </div>
      </div>
    </main>
    <!-- Status Bar -->
  </div>
</template>
