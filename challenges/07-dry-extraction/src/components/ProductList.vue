<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

const products = ref<Product[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const searchQuery = ref('');
const currentPage = ref(1);
const pageSize = 10;

const filteredProducts = computed(() => {
    if (!searchQuery.value) return products.value;
    const query = searchQuery.value.toLowerCase();
    return products.value.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
});

const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * pageSize;
    return filteredProducts.value.slice(start, start + pageSize);
});

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / pageSize));

async function fetchProducts() {
    loading.value = true;
    error.value = null;
    try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        products.value = await response.json();
    } catch (e) {
        error.value = e instanceof Error ? e.message : 'An error occurred';
    } finally {
        loading.value = false;
    }
}

async function deleteProduct(id: number) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    loading.value = true;
    error.value = null;
    try {
        const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Failed to delete product');
        products.value = products.value.filter(p => p.id !== id);
    } catch (e) {
        error.value = e instanceof Error ? e.message : 'An error occurred';
    } finally {
        loading.value = false;
    }
}

function nextPage() {
    if (currentPage.value < totalPages.value) currentPage.value++;
}

function prevPage() {
    if (currentPage.value > 1) currentPage.value--;
}

onMounted(fetchProducts);
</script>

<template>
    <div class="product-list">
        <div v-if="loading" class="loading">Loading...</div>
        <div v-else-if="error" class="error">{{ error }}</div>
        <template v-else>
            <input v-model="searchQuery" placeholder="Search products..." class="search-input" />
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="product in paginatedProducts" :key="product.id">
                        <td>{{ product.name }}</td>
                        <td>${{ product.price.toFixed(2) }}</td>
                        <td>{{ product.category }}</td>
                        <td><button @click="deleteProduct(product.id)">Delete</button></td>
                    </tr>
                </tbody>
            </table>
            <div class="pagination">
                <button @click="prevPage" :disabled="currentPage === 1">Previous</button>
                <span>Page {{ currentPage }} of {{ totalPages }}</span>
                <button @click="nextPage" :disabled="currentPage === totalPages">Next</button>
            </div>
        </template>
    </div>
</template>
