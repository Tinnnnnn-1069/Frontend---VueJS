<template>
  <v-main class="about-bg">
    <v-container class="mt-10 fixed-row">
      <v-row justify="start" align="stretch" dense>
        <v-col v-for="(order, i) in paginatedOrders" :key="i" cols="12" md="12">
          <v-card class="pa-4 rounded-lg" outlined>
            <v-row align="center" no-gutters>
              <!-- รูป -->
              <v-col cols="5">
                <v-img
                  src="@/assets/Apricots.webp"
                  height="200"
                  class="rounded-lg"
                  cover
                />
              </v-col>

              <!-- เนื้อหา -->
              <v-col cols="7" class="pl-6 d-flex flex-column justify-start">
                <h2 class="text-h6 font-weight-bold mb-2 text-primary">
                  Order : {{ order.orderCode }}
                </h2>

                <p class="text-body-1 mb-1">
                  <strong>ผู้ซื้อ :</strong> {{ order.buyer }}
                </p>

                <p class="text-body-1 mb-1 text-success font-weight-bold">
                  Total : {{ order.grandTotal }} ฿
                </p>

                <div class="mt-2">
                  <h3 class="text-subtitle-2 font-weight-bold mb-1">รายการสินค้า : </h3>
                  <ul class="pl-4">
                    <li
                      v-for="(it, j) in order.items"
                      :key="j"
                      class="text-body-2"
                    >
                      {{ it.productId?.name }} × {{ it.quantity }}
                      <span class="grey--text">({{ it.totalPrice }} ฿)</span>
                    </li>
                  </ul>
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>

      <!-- Pagination -->
    </v-container>
    <v-row justify="center" class="mt-6">
      <v-pagination
        v-model="page"
        :length="pageCount"
        :total-visible="7"
        color="primary"
      />
    </v-row>
  </v-main>
</template>

<script>
import axios from "axios";

export default {
  name: "OrderList",
  data() {
    return {
      orders: [],
      page: 1,
      perPage: 8, // ✅ 8 card ต่อหน้า
    };
  },
  computed: {
    pageCount() {
      return Math.ceil(this.orders.length / this.perPage);
    },
    paginatedOrders() {
      const start = (this.page - 1) * this.perPage;
      const end = start + this.perPage;
      return this.orders.slice(start, end);
    },
  },
  async mounted() {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/order", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      this.orders = res.data;
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  },
};
</script>

<style scoped>
.text-primary {
  color: #1976d2; /* ฟ้า Material Design */
}

.text-success {
  color: #66BB6A; /* เขียว Material Design */
}

.fixed-row {
  min-height: 980px;
}
</style>
