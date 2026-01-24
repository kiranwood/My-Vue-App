<template>
    <div class="landing-page">
        <h1>Cool Game :)</h1>
        <p>Best game ever!</p>

        <!--Widgets :)-->
        <CounterWidget />
        <LeaderboardSummary />
        <Footer />
    </div>
</template>

<script setup lang="ts">
    import CounterWidget from "../components/CounterWidget.vue";
    import LeaderboardSummary from "../components/LeaderboardSummary.vue"
    import Footer from "../components/Footer.vue";
</script>

<style scoped>
    p {
        color: #e0eafb;
    }

    .landing-page {
        text-align: center;
        margin-top: 10px;
        font-size: 40px;
        color: #f7fafe;
    }
</style>

