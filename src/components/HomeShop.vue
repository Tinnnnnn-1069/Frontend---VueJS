<template>
  <div>
    <v-row justify="center" class="my-4" dense style="gap: 1px">
      <v-col
        v-for="(item, index) in paginatedData"
        :key="index"
        cols="12"
        md="3"
        class="d-flex justify-center"
      >
        <v-card
          width="350"
          class="ma-1 pa-2"
          outlined
          rounded="lg"
          @click="openDetail(item)"
        >
          <v-img src="../assets/plantprofile.webp" height="250px"></v-img>
          <v-divider></v-divider>

          <v-card-title
            class="font-weight-bold text-uppercase d-flex justify-space-between align-center"
          >
            <span>{{ item.name }}</span>
            <span class="price-text">{{ item.price }} ฿</span>
          </v-card-title>

          <v-card-text>
            {{ item.description }}
          </v-card-text>

          <v-card-actions class="pa-2 d-flex justify-end">
            <!-- จำนวนสินค้า -->
            <!-- <span class="stock-text mr-2">{{ item.stock }}</span> -->

            <!-- ปุ่ม Add -->
            <v-btn color="red lighten-2" dark @click.stop="addToCart(item)">
              Add
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Pagination -->
    <div class="text-center mt-6">
      <v-pagination
        v-model="page"
        :length="pageCount"
        total-visible="5"
      ></v-pagination>
    </div>

    <!-- Dialog: รายละเอียดสินค้า -->
    <v-dialog v-model="showDetail" max-width="600px">
      <v-card outlined rounded="lg" class="pa-2">
        <!-- รูปภาพ -->
        <v-img
          :src="
            selectedProduct?.image || require('../assets/plantprofile.webp')
          "
          height="250px"
          class="rounded-lg mb-3"
        ></v-img>

        <!-- ชื่อ -->
        <v-card-title class="font-weight-bold text-uppercase">
          {{ selectedProduct?.name }}
        </v-card-title>

        <!-- รายละเอียด -->
        <v-card-text>
          <v-text-field
            :value="selectedProduct?.description"
            label="รายละเอียด"
            outlined
            dense
            readonly
            class="rounded-lg mb-4"
          ></v-text-field>

          <v-text-field
            :value="selectedProduct?.price + ' บาท'"
            label="ราคา"
            outlined
            dense
            readonly
            class="rounded-lg mb-4"
          ></v-text-field>

          <v-text-field
            :value="selectedProduct?.stock"
            label="จำนวนสินค้า"
            outlined
            dense
            readonly
            class="rounded-lg mb-4"
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-btn
            v-if="isAdmin"
            color="red"
            dark
            @click="deleteProduct(selectedProduct._id)"
          >
            ลบ
          </v-btn>

          <v-btn
            v-if="isAdmin"
            color="blue"
            dark
            @click="editProduct(selectedProduct)"
          >
            แก้ไข
          </v-btn>

          <v-spacer></v-spacer>
          <v-btn text @click="showDetail = false">ปิด</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Dialog: ฟอร์มแก้ไข -->
    <v-dialog v-model="showEdit" max-width="600px">
      <v-card outlined rounded="lg" class="pa-2">
        <v-card-title class="headline font-weight-bold"
          >แก้ไขสินค้า</v-card-title
        >

        <v-card-text>
          <!-- แสดงรูป -->
          <v-img
            :src="postdata.image || require('../assets/plantprofile.webp')"
            height="200px"
            contain
            class="rounded-lg mb-4"
          ></v-img>

          <v-text-field
            v-model="postdata.productCode"
            label="รหัสสินค้า"
            outlined
            dense
            class="rounded-lg mb-4"
          ></v-text-field>

          <v-text-field
            v-model="postdata.name"
            label="ชื่อสินค้า"
            outlined
            dense
            class="rounded-lg mb-4"
          ></v-text-field>

          <v-textarea
            v-model="postdata.description"
            label="รายละเอียด"
            outlined
            dense
            rows="3"
            class="rounded-lg mb-4"
          ></v-textarea>

          <v-text-field
            v-model="postdata.price"
            type="number"
            label="ราคา"
            suffix="บาท"
            outlined
            dense
            class="rounded-lg mb-4"
          ></v-text-field>

          <v-text-field
            v-model="postdata.stock"
            type="number"
            label="จำนวนสินค้า"
            outlined
            dense
            class="rounded-lg mb-4"
          ></v-text-field>
        </v-card-text>

        <v-card-actions>
          <v-btn color="green" dark @click="updateProduct">บันทึก</v-btn>
          <v-spacer></v-spacer>
          <v-btn text @click="showEdit = false"> ยกเลิก</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-btn
      v-if="isAdmin"
      fab
      color="green"
      dark
      class="fab-add"
      @click="showAdd = true"
    >
      <v-icon>mdi-plus</v-icon>
    </v-btn>

    <!-- Dialog: เพิ่มสินค้า -->
    <v-dialog v-model="showAdd" max-width="600px">
      <v-card outlined rounded="lg" class="pa-2">
        <v-card-title class="headline font-weight-bold">
          เพิ่มสินค้าใหม่
        </v-card-title>

        <v-card-text>
          <v-text-field
            v-model="newProduct.productCode"
            label="รหัสสินค้า"
            outlined
            dense
            class="rounded-lg mb-4"
          ></v-text-field>

          <v-text-field
            v-model="newProduct.name"
            label="ชื่อสินค้า"
            outlined
            dense
            class="rounded-lg mb-4"
          ></v-text-field>

          <v-textarea
            v-model="newProduct.description"
            label="รายละเอียด"
            outlined
            dense
            rows="3"
            class="rounded-lg mb-4"
          ></v-textarea>

          <v-text-field
            v-model="newProduct.price"
            type="number"
            label="ราคา"
            suffix="บาท"
            outlined
            dense
            class="rounded-lg mb-4"
          ></v-text-field>

          <v-text-field
            v-model="newProduct.stock"
            type="number"
            label="จำนวนสินค้า"
            outlined
            dense
            class="rounded-lg mb-4"
          ></v-text-field>
        </v-card-text>

        <v-card-actions>
          <v-btn color="green" dark @click="addProduct">บันทึก</v-btn>
          <v-spacer></v-spacer>
          <v-btn text @click="showAdd = false">ยกเลิก</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      apidata: [],
      page: 1,
      itemsPerPage: 9,
      id: "",
      showAdd: false,
      newProduct: {
        productCode: "",
        name: "",
        description: "",
        price: null,
        stock: null,
      },
      postdata: {
        productCode: "",
        name: "",
        description: "",
        price: null,
        stock: null,
      },
      postdefault: {
        productCode: "",
        name: "",
        description: "",
        price: null,
        stock: null,
      },
      showDetail: false,
      showEdit: false,
      selectedProduct: null,
      role: localStorage.getItem("role") || "user",
    };
  },
  computed: {
    pageCount() {
      return Math.ceil(this.apidata.length / this.itemsPerPage);
    },
    paginatedData() {
      const start = (this.page - 1) * this.itemsPerPage;
      return this.apidata.slice(start, start + this.itemsPerPage);
    },
    isAdmin() {
      return this.role === "admin";
    },
  },
  created() {
    this.getData();
  },
  methods: {
    async getData() {
      try {
        const res = await this.axios.get("http://localhost:5000/api/product");
        this.apidata = res.data;
      } catch (err) {
        console.error("Get Data Error:", err.message);
      }
    },
    addToCart(product) {
      this.$store.commit("ADD_TO_CART", product);
    },

    openDetail(item) {
      this.selectedProduct = item;
      this.showDetail = true;
    },

    // ลบสินค้า
    async deleteProduct(id) {
      if (!confirm("Comfirm to delete this product")) return;
      try {
        const token = localStorage.getItem("token");
        await this.axios.delete(`http://localhost:5000/api/product/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        this.getData();
        this.showDetail = false;
      } catch (err) {
        console.error("Delete Error:", err.message);
        alert("ลบสินค้าไม่สำเร็จ");
      }
    },

    editProduct(product) {
      this.postdata = { ...product }; // copy ข้อมูลมาแก้ไข
      this.showDetail = false;
      this.showEdit = true;
    },

    //อัปเดตสินค้า
    async updateProduct() {
      try {
        const token = localStorage.getItem("token");
        await this.axios.put(
          `http://localhost:5000/api/product/${this.postdata._id}`,
          this.postdata,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        alert("Update Complete");
        this.getData();
        this.showEdit = false;
        this.postdata = { ...this.postdefault };
      } catch (err) {
        console.error("Update Error:", err.message);
        alert("อัปเดตไม่สำเร็จ");
      }
    },

    async addProduct() {
    try {
      const token = localStorage.getItem("token");
      await this.axios.post("http://localhost:5000/api/product", this.newProduct, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("เพิ่มสินค้าเรียบร้อย");
      this.getData();
      this.showAdd = false;
      this.newProduct = {
        productCode: "",
        name: "",
        description: "",
        price: null,
        stock: null,
      };
    } catch (err) {
      console.error("Add Product Error:", err.message);
      alert("เพิ่มสินค้าไม่สำเร็จ");
    }
  },
  },
};
</script>

<style scoped>
.fixed-row {
  height: 800px;
}

.price-text {
  color: #ef5350;
  font-weight: bold;
}

/* .stock-text {
  color: #66BB6A;
  font-weight: bold;
  font-size: 1.2rem;
} */

.fab-add {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 999;
}

</style>
