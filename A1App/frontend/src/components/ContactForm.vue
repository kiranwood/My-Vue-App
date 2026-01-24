<template>
    <div class="contact-form">
        <div class="form">
            <textarea readwrite ref="form-input" placeholder="Send us a message.." />

            <button @click="SendMessage">Send</button>
        </div>

        <p v-if="responseMessage" class="response">{{ responseMessage }}</p>
    </div>
</template>

<script setup lang="ts">
    import { useTemplateRef, onMounted, ref } from "vue";

    const responseMessage = ref("")
    const input = useTemplateRef("form-input");

    // Sends data (FUTURE) and gives response to user
    const SendMessage = () => {
        responseMessage.value = 'Message sent!';
        input.value.value = ""; // Resets textarea
    };
    
</script>

<style scoped>
    /*Elements*/
    textarea {
        font-size: 40px;
        width: 700px;
        height: 300px;
        font-family: 'Comic Sans MS';
    }

    button {
        margin: 30px;
        font-size: 30px;
        padding: 8px;
        color: #6495ed;
        font-family: 'Comic Sans MS';
    }

    /*Classes*/
    .form {
        align-items: center;
        display: flex;
        flex-direction: column;
    }

    .contact-form {
        text-align: center;
        margin: 60px;
        font-size: 30px;
        color: #f7fafe;
    }
</style>
