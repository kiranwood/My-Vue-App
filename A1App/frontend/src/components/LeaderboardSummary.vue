<template>
    <div class="leaderboard-summary">
        <h2>Leaderboard Summary</h2>
        <table>
            <thead>
                <tr>
                    <th>Player</th>
                    <th>Score</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in leaderboardData" :key="index">
                    <td> {{ item.player }}</td>
                    <td> {{ item.score }}</td>
                </tr>
            </tbody>
        </table>

        <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
</template>

<script setup lang="ts">
    import { onMounted, ref } from "vue";

    type LeaderboardItem = {
        player: string;
        score: number;
    }

    const leaderboardData = ref<LeaderboardItem[]>([]);
    const errorMessage = ref("");

    async function fetchleaderboardData() {
        try {
            const res = await fetch("http://localhost:3000/api/leaderboard-summary");

            if (!res.ok) throw new Error(`Server error. ${res.status}`);

            // Can only get first 5 data points
            const data = (await res.json()) as LeaderboardItem[];
            leaderboardData.value = data.slice(0, 5);
        }
        catch (error: any) {
            errorMessage.value = err?.message ?? "Unknown";
        }
    }

    onMounted(() => {
        fetchleaderboardData();
    });

</script>

<style scoped>
    .leaderboard-summary {
        margin-top: 10px;
    }

    table {
        border-collapse: collapse;
        margin: auto;
        color: #e0eafb;
    }

    th, td {
        border: 1px solid #ccc;
        padding: 15px;
    }

    .error {
        color: rebeccapurple;
    }
</style>