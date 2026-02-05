<script setup>
import { onMounted, ref } from 'vue'
import { supabase } from '../utils/supabase'
import { useNotesStore } from '@/stores/notes'


const notesStore = useNotesStore()

const formatDate = (dateString) => {
  if (!dateString) return 'No Date'
  const date = new Date(dateString)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${day}-${month}-${year} ${hours}:${minutes}`
}

</script>

<template>
    <aside class="sidebar">
        <div class="sidebar-header">
            <h3>My Notes</h3>
            <button class="add-btn" @click="notesStore.addNote">+</button>
        </div>
        
        <ul class="notes-list">
            <li v-for="note in notesStore.notes" 
                :key="note.id"
                :class="['note-item', { active: notesStore.selectedNote?.id === note.id }]"
                @click="notesStore.selectNote(note)">
                
                <span class="note-title">{{ note.title || 'Untitled Note' }}</span>
                <span class="note-preview">{{ note.content?.replace(/<[^>]*>/g, '').substring(0, 30) }}...</span>
                <div class="date-container">

                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                    <span class="note-date">{{ formatDate(note.created_at) }}</span>
                </div>
            </li>
        </ul>
    </aside>
</template>

<style scoped>
.sidebar {
    background-color: #f8f9fa;
    height: 100vh;
    display: flex;
    flex-direction: column;
    border-right: 1px solid #eee;
}

.sidebar-header {
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.sidebar-header h3 {
    margin: 0;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #888;
}

.add-btn {
    background: #e9ecef;
    border: none;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    cursor: pointer;
    font-weight: bold;
    transition: background 0.2s;
}

.add-btn:hover {
    background: #dee2e6;
}

.notes-list {
    list-style: none;
    padding: 0;
    margin: 0;
    overflow-y: auto;
}

.note-item {
    padding: 15px 20px;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.note-item:hover {
    background-color: #f1f3f5;
}

/* The Active State */
.note-item.active {
    background-color: #e7f1ff;
    border-left: 4px solid #007bff;
}

.note-title {
    font-weight: 600;
    font-size: 0.95rem;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.note-preview {
    font-size: 0.8rem;
    color: #888;
}

.note-date {
    margin-left: 10px;
    font-size: 0.8rem;
    color: #888;
}
</style>