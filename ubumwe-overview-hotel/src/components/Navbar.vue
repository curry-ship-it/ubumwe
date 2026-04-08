<template>
  <nav class="nav">
    <h2>UBUMWE Hotel</h2>
    <div>
      <router-link to="/">Home</router-link>
      <router-link to="/about">About</router-link>
      <router-link to="/contact">Contact</router-link>
      <router-link to="/registration">Register Room</router-link>
    </div>
  </nav>
</template>

<style>
.nav {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  background: #2c3e50;
  color: white;
}
a {
  margin: 10px;
  color: white;
}
</style>