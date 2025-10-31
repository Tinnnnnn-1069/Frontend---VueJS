<template>
  <v-navigation-drawer v-model="drawer" right temporary width="400">
    <v-toolbar flat>
      <v-toolbar-title>🛒 ตะกร้าสินค้า</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn icon @click="drawer = false">
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </v-toolbar>

    <v-divider></v-divider>

    <v-list>
      <v-list-item v-for="(item, i) in cartItems" :key="i">
        <v-list-item-avatar>
          <v-img :src="item.image || require('@/assets/plantprofile.webp')" />
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title>{{ item.name }}</v-list-item-title>
          <v-list-item-subtitle>
            {{ item.price }} × 
            <v-text-field
              v-model.number="item.quantity"
              type="number"
              class="mt-0 pt-0"
              style="width:60px"
              @change="updateQuantity(item._id, item.quantity)"
              dense
            />
          </v-list-item-subtitle>
        </v-list-item-content>

        <v-list-item-action>
          <v-btn icon color="red" @click="removeItem(item._id)">
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </v-list-item-action>
      </v-list-item>
    </v-list>

    <v-divider></v-divider>

    <div class="pa-4">
      <p class="font-weight-bold">
        รวมทั้งหมด: {{ cartTotal }} บาท
      </p>
      <v-btn
        block color="green" dark
        @click="checkout"
        :disabled="cartItems.length === 0"
      >
        สั่งซื้อ
      </v-btn>
    </div>
  </v-navigation-drawer>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: "CartSidebar",
  data() { return { drawer: false } },
  computed: { ...mapGetters(["cartItems", "cartTotal"]) },
  methods: {
    removeItem(id) { this.$store.commit("REMOVE_FROM_CART", id) },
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
        this.drawer = false
      } catch (err) {
        console.error(err)
        alert("สั่งซื้อไม่สำเร็จ: " + (err.response?.data || err.message))
      }
    }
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
    this.drawer = false
    this.$router.push("/cartlist")  // เปลี่ยนจาก /orderlist เป็น /cartlist
  } catch (err) {
    console.error(err)
    alert("สั่งซื้อไม่สำเร็จ: " + (err.response?.data || err.message))
  }
}

}
</script>
