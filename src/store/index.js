import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)
import horse from './modules/horse.js'
import program from './modules/program.js'
export default new Vuex.Store({
  state: {
  },
  getters: {
  },
  mutations: {
  },
  actions: {
  },
  modules: {
    horse,
    program
  }
})
