<script setup>
import { onMounted, ref } from 'vue'
import IconWhatsapp from './IconWhatsapp.vue'
import { WA_CEK } from '../data/site.js'

const entering = ref(false)
onMounted(() => { entering.value = !window.location.hash || window.location.hash === '#beranda' })
</script>

<template>
  <section class="hero" id="beranda" :class="{ 'hero-entering': entering }">
    <div class="wrap">
      <div class="hero-in">
        <div class="hero-copy">
          <h1>Kos &amp; kontrakan di Sibuhuan</h1>
          <p class="lead">Sewa kamar kos bulanan dan kontrakan di Sibuhuan, Padang Lawas. Lokasi strategis di kawasan Ikpos, dekat MAN 1 Padang Lawas, Bank BRI KCU Sibuhuan, Pasar Sibuhuan, dan perkantoran.</p>
          <div class="hero-actions">
            <a class="btn btn-wa" :href="WA_CEK" target="_blank" rel="noopener">
              <IconWhatsapp />
              Cek harga &amp; kamar tersedia
            </a>
          </div>
          <div class="hero-ornaments" aria-hidden="true">
            <svg class="hero-ornament hero-ornament-key" viewBox="0 0 100 100" width="100" height="100" fill="none">
              <circle cx="35" cy="32" r="19" />
              <circle cx="35" cy="29" r="6" />
              <path d="M35 51v34h14v-9h-8v-9h8v-9H35" />
              <path class="hero-ornament-accent" d="M19 17C8 18 5 30 12 38" />
            </svg>
            <svg class="hero-ornament hero-ornament-home" viewBox="0 0 120 100" width="120" height="100" fill="none">
              <path class="hero-ornament-accent" d="m13 43 47-31 47 31" />
              <path d="m19 45 41-28 41 28M26 42v44h68V42M51 86V58h19v28M35 52h9v12h-9zM78 52h9v12h-9zM20 87h80" />
              <path d="M76 24V13h12v19M64 73h1" />
            </svg>
            <svg class="hero-ornament hero-ornament-plant" viewBox="0 0 100 110" width="100" height="110" fill="none">
              <path d="M50 76V36M50 59C28 60 20 45 24 33c17 0 28 10 26 26ZM50 44c-2-20 9-30 25-31 5 16-5 30-25 31Z" />
              <path class="hero-ornament-accent" d="m32 77 5 25h27l5-25M29 76h43" />
              <path d="m34 44 16 15m13-34L50 44" />
            </svg>
          </div>
        </div>
        <div class="hero-gallery">
          <figure class="hero-photo hero-photo-featured">
            <img v-skeleton src="/hero-exterior.webp" alt="Tampak depan bangunan Kos dan Kontrakan Hafiz Ikpos di Sibuhuan, Padang Lawas" width="1376" height="768" fetchpriority="high" decoding="sync">
          </figure>
          <figure class="hero-photo hero-photo-small">
            <img v-skeleton src="/hero-room.webp" alt="Kamar kos bulanan dengan tempat tidur nyaman di Sibuhuan" width="1200" height="896" loading="lazy" decoding="async">
          </figure>
          <figure class="hero-photo hero-photo-small">
            <img v-skeleton src="/hero-interior.webp" alt="Interior kamar kos dan kamar mandi dalam Kos Hafiz Ikpos Sibuhuan" width="1200" height="896" loading="lazy" decoding="async">
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>
