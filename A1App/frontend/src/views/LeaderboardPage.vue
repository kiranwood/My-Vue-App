<template>
    <div class="leaderboard-page">
        <h1>Leaderboard</h1>

        <!--Widgets-->
        <SearchBar />
        <LeaderboardTable />
        <Footer />
    </div>
</template>

<script setup lang="ts">
    // Import widgets
    import LeaderboardTable from "../components/LeaderboardTable.vue";
    import SearchBar from "../components/SearchBar.vue";
    import Footer from "../components/Footer.vue";
</script>

<style scoped>
    /*Elements*/
    h1 {
        margin-top: 80px;
        margin-bottom: 0px;
    }

    /*Classes*/
    .leaderboard-page {
        text-align: center;
        margin-top: 30px;
        color: #f7fafe;
        font-size: 60px;
    }
</style>



