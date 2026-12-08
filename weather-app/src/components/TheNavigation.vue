<template>
  <nav id="nav" class="w-fit mx-auto mt-4 px-8 py-5 bg-[#213178] rounded-full">
    <div id="navlinks" class="flex justify-center items-center gap-5 font-sans text-[18px]">
      <router-link
        to="/"
        class="text-white no-underline hover:opacity-85"
        active-class="!text-[#FBBF24]"
      >
        Home
      </router-link>

      <router-link
        to="/three-day"
        class="text-white no-underline hover:opacity-85"
        active-class="!text-[#FBBF24]"
      >
        3-Day Forecast
      </router-link>

      <router-link
        to="/24hour"
        class="text-white no-underline hover:opacity-85"
        active-class="!text-[#FBBF24]"
      >
        24-Hour Forecast
      </router-link>
    </div>
  </nav>
</template>
