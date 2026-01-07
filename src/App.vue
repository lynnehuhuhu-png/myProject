<script setup>
import { useUserStore, useCounterStore } from './stores'
const uesrStore = useUserStore()
const counterStore = useCounterStore()
</script>

<template>
  <div>
    <hr />
    <router-view></router-view>
    我是App
    <p>{{ uesrStore.token }}</p>
    <el-button @click="uesrStore.setToken('bear sdbdkja')">登录</el-button>
    <el-button @click="uesrStore.removeToken()">退出</el-button>
    <hr />
    {{ counterStore.count }}
    <el-button @click="counterStore.add(2)">+2</el-button>
  </div>
</template>

<style scoped></style>
