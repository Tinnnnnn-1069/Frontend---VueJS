<template>
  <v-main>
    <v-container class="d-flex align-center justify-center fill-height">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="5">
          <v-card class="pa-8 glass-card">
            <v-col cols="12" class="d-flex justify-center mb-4">
              <v-img
                src="@/assets/aboutme.jpg"
                max-width="150"
                max-height="150"
                class="rounded-circle"
                cover
              />
            </v-col>

            <v-card-title class="justify-center font-weight-bold text-h5">
              User Profile
            </v-card-title>

            <v-card-text>
              <v-text-field
                v-model="user.username"
                label="Username"
                outlined
                dense
                hide-details
                readonly
                class="rounded-lg mb-4 thick-border"
              />
              <v-text-field
                v-model="user.name"
                label="Name"
                outlined
                dense
                hide-details
                readonly
                class="rounded-lg mb-4 thick-border"
              />
              <v-text-field
                v-model="user.surname"
                label="Surname"
                outlined
                dense
                hide-details
                readonly
                class="rounded-lg mb-4 thick-border"
              />
              <v-text-field
                v-model="user.gender"
                label="Gender"
                outlined
                dense
                hide-details
                readonly
                class="rounded-lg mb-4 thick-border"
              />
              <v-text-field
                v-model="user.age"
                label="Age"
                outlined
                dense
                hide-details
                readonly
                class="rounded-lg mb-4 thick-border"
              />

              <v-btn
                block
                color="blue darken-2"
                class="white--text py-3"
                @click="logout"
              >
                Log out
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
      user: {
        username: "",
        name: "",
        surname: "",
        gender: "",
        age: "",
      },
    }
  },
  async mounted() {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        this.$router.push("/login")
        return
      }

      // ✅ decode JWT (แบบไม่ต้องใช้ jwt-decode package)
      const base64Payload = token.split(".")[1]
      const payload = JSON.parse(atob(base64Payload))

      // เช็ค expired
      const now = Date.now() / 1000
      if (payload.exp && payload.exp < now) {
        localStorage.removeItem("token")
        this.$router.push("/login")
        return
      }

      const userId = payload.user?.id || payload.user?._id
      if (!userId) {
        throw new Error("ไม่พบ userId ใน token")
      }

      // ✅ ดึงข้อมูลจาก backend
      const res = await this.axios.get(`http://localhost:5000/api/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      this.user = res.data
    } catch (err) {
      console.error("Error loading user profile:", err)
      this.$router.push("/login")
    }
  },
  methods: {
    logout() {
      localStorage.removeItem("token")
      localStorage.removeItem("role")
      this.$router.push("/shop")
    },
  },
}
</script>


<style scoped>
.glass-card {
  background: rgba(255, 255, 255, 1);
  backdrop-filter: blur(8px);
  border-radius: 16px;
}

.thick-border .v-input__control {
  border-width: 2px !important;
  border-color: #3f51b5 !important;
  border-style: solid !important;
  border-radius: 10px !important;
}

.appbar-border {
  border-bottom: 4px solid black !important; 
  box-shadow: none !important; 
}

</style>
