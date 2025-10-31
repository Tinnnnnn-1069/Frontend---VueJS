<template>
  <v-app-bar flat color="white" height="80" class="px-10 appbar-border">
    <v-toolbar-title class="font-weight-bold d-flex align-center mt-3">
      <router-link to="/" class="d-flex align-center">
        <v-img
          src="@/assets/logoshop.png"
          max-width="100"
          max-height="80"
          contain
          class="cursor-pointer"
        />
      </router-link>
    </v-toolbar-title>

    <v-spacer></v-spacer>
    <v-btn :to="'/shop'" text>Home</v-btn>
    <v-btn icon class="cart-btn" @click="goToCartList">
      <v-badge :content="$store.getters.cartCount" color="red" overlap>
        <v-img
          src="@/assets/cart4.png"
          max-width="30"
          max-height="30"
          contain
        />
      </v-badge>
    </v-btn>

    <!-- เช็ค login -->
    <template v-if="isLogin">
      <!-- ถ้า login แล้ว -->
      <v-menu offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-avatar v-bind="attrs" v-on="on" size="40" class="cursor-pointer">
            <v-img src="@/assets/aboutme.jpg" alt="Profile" />
          </v-avatar>
        </template>

        <v-list>
          <v-list-item @click="goToOrderList">
            <v-list-item-title>คำสั่งซื้อ</v-list-item-title>
          </v-list-item>
          <v-list-item @click="goToUser">
            <v-list-item-title>บัญชีผู้ใช้</v-list-item-title>
          </v-list-item>
          <v-list-item @click="logout">
            <v-list-item-title>Logout</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </template>
    <template v-else>
      <!-- ถ้ายังไม่ได้ login -->
      <v-btn :to="'/login'" text>Log-in</v-btn>
    </template>
  </v-app-bar>
</template>

<script>
export default {
  name: "ShopBar",
  data() {
    return {
      isLogin: false,
    };
  },
  created() {
    this.checkLogin();
  },
  watch: {
    // ✅ เช็คทุกครั้งที่เปลี่ยนหน้า
    $route() {
      this.checkLogin();
    },
  },
  methods: {
    checkLogin() {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const base64Payload = token.split(".")[1];
          const payload = JSON.parse(atob(base64Payload));

          // ✅ เช็ค expired
          const now = Date.now() / 1000;
          if (payload.exp && payload.exp > now) {
            this.isLogin = true;
            return;
          }
        } catch (e) {
          console.error("Invalid token");
        }
      }
      // ถ้า token ไม่ valid
      this.isLogin = false;
      localStorage.removeItem("token");
    },
    goToUser() {
      if (this.$route.path !== "/user") {
        this.$router.push("/user");
      }
    },
    goToOrderList() {
      if (this.$route.path !== "/orderlist") {
        this.$router.push("/orderlist");
      }
    },
    logout() {
      localStorage.removeItem("token");
      this.isLogin = false;
      this.$router.push("/login");
    },
    goToCartList() {
      if (this.$route.path !== "/cartlist") {
        this.$router.push("/cartlist");
      }
    },
  },
};
</script>


<style scoped>
.appbar-border {
  border-bottom: 2px solid black !important;
  box-shadow: none !important;
}
.cursor-pointer {
  cursor: pointer;
}
.cart-btn {
  margin-left: 10px; /* ขยับออกจากปุ่มด้านซ้าย */
  margin-right: 10px; /* ขยับออกจากปุ่มด้านขวา */
}
</style>
