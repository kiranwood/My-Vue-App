<template>
    <div class="about-page">
        <h1>About this game</h1>
        <p>Its super cool :P</p>

        <!--Probably should add widgets :)-->
        <Footer />
    </div>
</template>

<script setup lang="ts">
    import Footer from "../components/Footer.vue";
</script>

<style scoped>
    .about-page {
        text-align: center;
        margin-top: 10px;
        font-size: 40px;
        color: #f7fafe;
    }
</style>
