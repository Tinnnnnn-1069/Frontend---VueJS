import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    cart: []
  },
  mutations: {
    ADD_TO_CART(state, product) {
      const existing = state.cart.find(item => item._id === product._id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.cart.push({ ...product, quantity: 1 })
      }
    },
    REMOVE_FROM_CART(state, productId) {
      state.cart = state.cart.filter(item => item._id !== productId)
    },
    CLEAR_CART(state) {
      state.cart = []
    },
    UPDATE_QUANTITY(state, { productId, quantity }) {
      const item = state.cart.find(i => i._id === productId)
      if (item) item.quantity = quantity
    }
  },
  getters: {
    cartItems: state => state.cart,
    cartCount: state => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    cartTotal: state => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }
})
