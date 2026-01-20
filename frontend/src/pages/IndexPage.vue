<template>
  <q-page class="q-pa-md">
    <!-- Header -->
    <div class="row items-center justify-between q-mb-md">
      <div>
        <div class="text-h4 text-weight-bold">Demo API</div>
        <div class="text-grey-7">
          Connecting to Backend • API: {{ API_URL }}
        </div>
      </div>
      <q-btn
        outline
        icon="refresh"
        label="Reload"
        :loading="loading"
        @click="fetchDemo"
      />
    </div>

    <!-- Demo Content -->
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <q-card flat bordered class="rounded-borders">
          <q-card-section>
            <div class="text-h6">Server Response (/api/demo)</div>
          </q-card-section>
          <q-separator />
          <q-card-section>
            <div v-if="loading" class="row justify-center q-pa-md">
              <q-spinner size="30px" color="primary" />
            </div>
            <div v-else-if="errorMessage" class="text-negative">
              <q-icon name="error" /> {{ errorMessage }}
            </div>
            <pre v-else class="bg-grey-1 q-pa-md rounded-borders">{{ demoData }}</pre>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'

// Use VITE_API_URL as requested
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const demoData = ref(null)
const loading = ref(false)
const errorMessage = ref('')

const fetchDemo = async () => {
  loading.value = true
  errorMessage.value = ''
  demoData.value = null
  try {
    const res = await axios.get(API_URL + '/api/demo')
    demoData.value = res.data
  } catch (err) {
    console.error('API /api/demo error:', err)
    errorMessage.value = err.message || 'Failed to connect to server'
  } finally {
    loading.value = false
  }
}

onMounted(fetchDemo)
</script>
