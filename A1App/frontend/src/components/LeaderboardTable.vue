<template>
    <div class="leaderboard-table">
        <table>
            <thead>

                <!--Header-->
                <tr>
                    <th>Game Id</th>
                    <th>Player</th>
                    <th>Score</th>
                    <th>Date Achieved</th>
                </tr>
            </thead>

            <tbody>

                <!--Data-->
                <tr v-for="(item, index) in leaderboardData" :key="index">
                    <td> {{ item.id }}</td>
                    <td> {{ item.player }}</td>
                    <td> {{ item.score }}</td>
                    <td> {{ item.date }}</td>
                </tr>
            </tbody>
        </table>

        <!---Error if applicable-->
        <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
</template>

<script setup lang="ts">
    import { onMounted, ref } from "vue";

    // Set leaderboard item type
    type LeaderboardItem = {
        player: string;
        date: string;
        score: number;
        id: number;
    };

    const leaderboardData = ref<LeaderboardItem[]>([]);
    const errorMessage = ref("");

    // Get data from api
    async function fetchleaderboardData() {
        try {
            const res = await fetch("http://localhost:3000/api/leaderboard-summary");

            if (!res.ok) throw new Error(`Server error. ${res.status}`);

            // Adds all the data
            const data = (await res.json()) as LeaderboardItem[];
            leaderboardData.value = data;
        } // Calls error if fails
        catch (error: any) {
            errorMessage.value = err?.message ?? "Unknown";
        }
    }

    // Renders board when component has finished initial rendering
    onMounted(() => {
        fetchleaderboardData();
    });

</script>

<style scoped>
    /*Elements*/
    table {
        border-collapse: collapse;
        margin: auto;
        font-size: 50px;
    }

    th, td {
        border: 1px solid #ccc;
        padding: 30px;
    }

    /*Classes*/
    .leaderboard-summary {
        margin-top: 10px;
    }

    .error {
        color: red;
    }
</style>