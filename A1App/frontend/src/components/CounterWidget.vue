<template>
    <section class="counter">
        <h2>Counter:</h2>
        <p>Count: {{ store.count }}</p>
        <p>Double: {{ store.doubleCount }}</p>

        <button @click="store.increment">Increment</button>
    </section>
</template>

<script setup lang="ts">
    import { useCounterStore } from "../stores/counter";

    const store = useCounterStore();
</script>

<style scoped>
    h2 {
        color: #f7fafe;
    }

    button {
        padding: 10px 10px;
        cursor: pointer;
        margin: 20px;
        color: #6495ed;
        font-size: 25px;
    }

    .counter {
        border: 1px solid #ccc;
        border-radius: 12px;
        color: #e0eafb;
    }
</style>