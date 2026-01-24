<template>
    <div class="search-bar">
        <input type="text" id="search-input" placeholder="Search.." />

        <button>Search</button>
    </div>
</template>

<script setup lang="ts">
    // Future: Add search bar implementation
</script>

<style scoped>
    /*Elements*/
    input {
        font-size: 20px;
        color: #6495ed;
        font-family: 'Comic Sans MS';
    }

    button {
        font-size: 20px;
        color: #6495ed;
        font-family: 'Comic Sans MS';
    }

    /*Classes*/
    .search-bar {
        text-align: center;
        margin-bottom: 30px;
        color: #f7fafe;
    }
</style>

