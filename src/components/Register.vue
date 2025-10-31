<template>
  <v-main class="login-bg">
    <v-container class="d-flex align-center justify-center fill-height">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="5">
          <v-card class="pa-8 glass-card" elevation="12">
            <!-- Title -->
            <v-card-title class="justify-center font-weight-bold text-h5">
              Sign up
            </v-card-title>

            <v-card-text>
              <v-text-field
                v-model="username"
                label="Username"
                outlined
                dense
                hide-details
                class="rounded-lg mb-4 thick-border"
              ></v-text-field>

              <v-text-field
                v-model="password"
                label="Password"
                type="password"
                outlined
                dense
                hide-details
                class="rounded-lg mb-6 thick-border"
              ></v-text-field>

              <v-text-field
                v-model="name"
                label="Name"
                outlined
                dense
                hide-details
                class="rounded-lg mb-4 thick-border"
              ></v-text-field>

              <v-text-field
                v-model="surname"
                label="Surname"
                outlined
                dense
                hide-details
                class="rounded-lg mb-6 thick-border"
              ></v-text-field>

                <v-select
                v-model="gender"
                :items="['ชาย', 'หญิง', 'อื่นๆ']"
                label="Gender"
                outlined
                dense
                hide-details
                class="rounded-lg mb-6 thick-border"
                />


              <v-text-field
                v-model="age"
                label="Age"
                outlined
                dense
                hide-details
                class="rounded-lg mb-6 thick-border"
              ></v-text-field>

              <v-btn
                block
                color="blue darken-2"
                class="white--text py-3"
                @click="register"
              >
                Sign up
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {
  data() {
    return {
      username: "",
      password: "",
      name: "",
      surname: "",
      gender: "",
      age: ""
    }
  },
  methods: {
    async register() {
      try {
        const res = await this.axios.post("http://localhost:5000/api/register", {
          username: this.username,
          password: this.password,
          name: this.name,
          surname: this.surname,
          gender: this.gender,
          age: this.age
        })

        console.log("Register success:", res.data)

        // ไปหน้า login หลังสมัครเสร็จ
        alert("Register Success! Please login.")
        this.$router.push("/login")

      } catch (err) {
        console.error("Register error:", err.response?.data || err.message)
        alert("Register failed: " + (err.response?.data || "Unknown error"))
      }
    },
  },
}
</script>

<style scoped>
.login-bg {
  background: url("@/assets/plantbg.jpg") no-repeat center center;
  background-size: cover;
  min-height: 100vh;
}

.glass-card {
  background: rgba(255, 255, 255,255); /* ความโปร่งใส */
  backdrop-filter: blur(8px); /* เบลอพื้นหลัง (glass effect) */
  border-radius: 16px;
}

.thick-border .v-input__control {
  border-width: 2px !important;
  border-color: #3f51b5 !important;
  border-style: solid !important;
  border-radius: 10px !important;
}
</style>
