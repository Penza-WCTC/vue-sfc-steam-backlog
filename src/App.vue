<script>
export default {
    name: 'App',

    data: function () {
        return {
            currentUser: {
                name: "testUser",
                id: "123123123123123123",
            },
        }
    },
}
</script>

<template>

    <body class="bg-secondary-subtle">
        <nav class="navbar bg-primary mb-4">
            <div class="container">
                <router-link class="navbar-brand" to="/">
                    <img src="./images/Logo v1.png" alt="Logo" width="30" height="24"
                        class="d-inline-block align-text-top">
                </router-link>
                <div class="justify-content-end">
                    <div class="row">
                        <div class="col-6">
                            
                            <router-link to="/create">
                                <p class="text-black">Create</p>
                            </router-link>
                        </div>
                        
                        <div class="col-6">

                            <router-link to="/profile">
                                <p class="text-black">Profile</p>
                            </router-link></div>
                        </div>
                        </div>
            </div>
        </nav>

        <div class="container-fluid">
            <router-view :current-user="currentUser"/>
        </div>

        <footer class="d-flex justify-content-center bg-secondary pt-1 mb-0 pb-1 fixed-bottom">
            <p>
                Steam Backlog - Kyle Penza <i class="bi bi-c-circle"></i>2025
            </p>
        </footer>
    </body>

</template>

<style scoped></style>
