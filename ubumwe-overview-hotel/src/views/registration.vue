<template>
  <div>
    <h1>Room Registration</h1>

    <form @submit.prevent="submitForm">
      <input v-model="room.name" placeholder="Room Name" required />
      <input v-model="room.type" placeholder="Room Type" required />
      <input v-model="room.price" placeholder="Price" required />
      <button type="submit">Register</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      room: {
        name: '',
        type: '',
        price: ''
      }
    }
  },
  methods: {
    submitForm() {
      alert('Room Registered Successfully!')
      console.log(this.room)
    }
  }
}
</script>