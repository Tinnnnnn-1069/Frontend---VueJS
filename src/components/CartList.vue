<template>
  <v-container class="d-flex justify-center">
    <v-col cols="12" md="6">
      <h2 class="text-h5 mb-6 text-center">ตะกร้าสินค้าของคุณ</h2>

      <!-- Card สำหรับแต่ละสินค้าใน Cart -->
      <v-card
        v-for="item in cartItems"
        :key="item._id"
        outlined
        rounded="lg"
        class="pa-4 mb-4 mx-auto"
        max-width="600"
      >
        <v-card-title class="d-flex align-center">
          <v-img
            :src="item.image || require('@/assets/plantprofile.webp')"
            height="80"
            width="80"
            contain
            class="rounded mr-4"
          />
          <div class="flex-grow-1">
            <div class="font-weight-bold">{{ item.name }}</div>
            <div>ราคา: {{ item.price }} บาท</div>
            <div class="text-subtitle-2 font-weight-medium">
              รวม: {{ item.price * item.quantity }} บาท
            </div>
          </div>
          <v-text-field
            v-model.number="item.quantity"
            type="number"
            min="1"
            class="ml-4"
            style="width: 70px"
            dense
            outlined
            @change="updateQuantity(item._id, item.quantity)"
          />
        </v-card-title>

        <v-card-actions class="justify-end">
          <v-btn color="red" text @click="removeItem(item._id)">ลบ</v-btn>
        </v-card-actions>
      </v-card>

      <!-- สรุปรวมทั้งหมด -->
      <v-card outlined rounded="lg" class="pa-4 mt-4 mx-auto" max-width="600">
        <v-card-title class="d-flex justify-space-between">
          <span class="font-weight-bold">รวมทั้งหมด:</span>
          <span class="font-weight-bold">{{ cartTotal }} บาท</span>
        </v-card-title>
        <v-card-actions>
          <v-btn color="green" dark block @click="checkout" :disabled="cartItems.length === 0">
            สั่งซื้อ
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-container>
</template>

<script>
import { mapGetters } from "vuex"

export default {
  name: "CartList",
  computed: {
    ...mapGetters(["cartItems", "cartTotal"])
  },
  methods: {
    removeItem(id) {
      this.$store.commit("REMOVE_FROM_CART", id)
    },
    updateQuantity(id, qty) {
      if (qty < 1) qty = 1
      this.$store.commit("UPDATE_QUANTITY", { productId: id, quantity: qty })
    },
    async checkout() {
      try {
        const token = localStorage.getItem("token")
        const orderCode = "ORD" + Date.now()
        const orderData = this.cartItems.map(item => ({
          productId: item._id,
          productCode: item.productCode,
          quantity: item.quantity
        }))

        const res = await this.axios.post(
          "http://localhost:5000/api/order",
          { orderCode, items: orderData },
          { headers: { Authorization: `Bearer ${token}` } }
        )

        alert("สั่งซื้อเรียบร้อย! รหัสออเดอร์: " + res.data.orderCode)
        this.$store.commit("CLEAR_CART")
      } catch (err) {
        console.error(err)
        alert("สั่งซื้อไม่สำเร็จ: " + (err.response?.data || err.message))
      }
    }
  }
}
</script>

<style scoped>
.v-card {
  transition: 0.2s;
}
.v-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
</style>
