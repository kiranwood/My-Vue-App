<script setup lang="ts">

</script>

<template>
  <div id="app">
      <header>
            
          <!--Links to each page-->
          <nav class="router-links">
              <router-link class="router" to="/">Home</router-link>
              <router-link class="router" to="/about">About</router-link> 
              <router-link class="router" to="/leaderboard">Leaderboard</router-link> 
              <router-link class="router" to="/contact">Contact</router-link> 
          </nav>
      </header>
      <main>
          <router-view /> <!--Shows the page-->
      </main>
  </div>
</template>

<style scoped>
    /*Classes*/
    .router-links {
        margin: 3%;
        font-size: 150%;
    }

    .router {
        margin: 1%;
        color: #f7fafe;
    }

    /*Id*/
    #app {
        background-color: cornflowerblue;
        font-family: 'Comic Sans MS';
    }
</style>
