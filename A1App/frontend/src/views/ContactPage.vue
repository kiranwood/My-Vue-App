<template>
    <div class="contact-page">
        <h1>Contact Us</h1>

        <!--Widgets-->
        <ContactForm />
        <Footer />
    </div>
</template>

<script setup lang="ts">
    // Import widgets
    import ContactForm from "../components/ContactForm.vue";
    import Footer from "../components/Footer.vue";
</script>

<style scoped>
    /*Elements*/
    h1 {
        margin-top: 80px;
        margin-bottom: 0px;
    }

    /*Classes*/
    .contact-page {
        text-align: center;
        margin-top: 30px;
        color: #f7fafe;
        font-size: 40px;
    }
</style>

