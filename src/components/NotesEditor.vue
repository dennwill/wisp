<script setup>
import { useNotesStore } from '@/stores/notes';
import { ref, watch } from 'vue';
import { useEditor, EditorContent } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';

const notesStore = useNotesStore()
const editedTitle = ref('')

const editor = useEditor({
  extensions: [StarterKit],
  content: '',
})

watch(() => notesStore.selectedNote, (newNote) => {
    if (newNote) {
        editedTitle.value = newNote.title
        if (editor.value) {
            editor.value.commands.setContent(newNote.content || '')
        }
    }
})

const save = () => {
  if (notesStore.selectedNote) {
    const updatedNote = {
      ...notesStore.selectedNote,
      title: editedTitle.value,
      content: editor.value.getHTML()
    }
    notesStore.updateNoteInDB(updatedNote)
  }
}

const deleteNote = () => {
  if (notesStore.selectedNote) {
    if (confirm('Are you sure you want to delete this note?')) {
      notesStore.deleteNote(notesStore.selectedNote.id)
    }
  }
}

const toggleBold = () => editor.value.commands.toggleBold()
const toggleItalic = () => editor.value.commands.toggleItalic()
const toggleUnderline = () => editor.value.commands.toggleUnderline()
const toggleStrike = () => editor.value.commands.toggleStrike()
const toggleCode = () => editor.value.commands.toggleCode()
const toggleCodeBlock = () => editor.value.commands.toggleCodeBlock()
const toggleBulletList = () => editor.value.commands.toggleBulletList()
const toggleOrderedList = () => editor.value.commands.toggleOrderedList()
</script>

<template>
  <div class="editor" v-if="notesStore.selectedNote">
    <div class="editor-header">
      <input 
        id="titleField" 
        v-model="editedTitle" 
        placeholder="Note Title"
        class="title-input"
      />
      <div class="button-group">
        <button class="icon-button save-icon" @click="save" title="Save note">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
            <polyline points="17 21 17 13 7 13 7 21"></polyline>
            <polyline points="7 3 7 8 15 8"></polyline>
          </svg>
        </button>
        <button class="icon-button delete-icon" @click="deleteNote" title="Delete note">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      </div>
    </div>

    <div class="toolbar" v-if="editor">
      <button 
        @click="toggleBold" 
        :class="{ active: editor.isActive('bold') }"
        class="toolbar-button"
        title="Bold (Ctrl+B)"
      >
        <strong>B</strong>
      </button>
      <button 
        @click="toggleItalic" 
        :class="{ active: editor.isActive('italic') }"
        class="toolbar-button"
        title="Italic (Ctrl+I)"
      >
        <em>I</em>
      </button>
      <button 
        @click="toggleStrike" 
        :class="{ active: editor.isActive('strike') }"
        class="toolbar-button"
        title="Strikethrough"
      >
        <s>S</s>
      </button>
      <button 
        @click="toggleCode" 
        :class="{ active: editor.isActive('code') }"
        class="toolbar-button"
        title="Inline Code"
      >
        <code>&lt;&gt;</code>
      </button>
      <div class="toolbar-divider"></div>
      <button 
        @click="toggleCodeBlock" 
        :class="{ active: editor.isActive('codeBlock') }"
        class="toolbar-button"
        title="Code Block"
      >
        &lt;/&gt;
      </button>
      <button 
        @click="toggleBulletList" 
        :class="{ active: editor.isActive('bulletList') }"
        class="toolbar-button"
        title="Bullet List"
      >
        ☰
      </button>
      <button 
        @click="toggleOrderedList" 
        :class="{ active: editor.isActive('orderedList') }"
        class="toolbar-button"
        title="Numbered List"
      >
        1.
      </button>
    </div>

    <div class="editor-body">
      <EditorContent :editor="editor" class="editor-content" />
    </div>
  </div>
  
  <div v-else class="no-selection">
    <p>Select a note to start editing</p>
  </div>
</template>

<style scoped>
.editor {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
}

.editor-header {
  display: flex;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid #f0f0f0;
}

.title-input {
  flex: 1;
  font-size: 2rem;
  font-weight: 600;
  border: none;
  outline: none;
  color: #333;
}

.editor-body {
  flex: 1;
  padding-top: 20px;
  overflow-y: auto;
}

.editor-content :deep(.ProseMirror) {
  outline: none;
  min-height: 400px;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #555;
}

.toolbar {
  display: flex;
  gap: 0.25rem;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
  flex-wrap: wrap;
  align-items: center;
}

.toolbar-button {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 36px;
  padding: 0 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: #fff;
  color: #333;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.toolbar-button:hover {
  background-color: #f5f5f5;
  border-color: #ccc;
}

.toolbar-button.active {
  background-color: #007bff;
  color: #fff;
  border-color: #0056b3;
}

.toolbar-divider {
  width: 1px;
  height: 24px;
  background-color: #ddd;
  margin: 0 4px;
}

.button-group {
    display: flex;
    gap: 0.5rem;
    align-items: center;
}

.icon-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: none;
    border-radius: 8px;
    background-color: transparent;
    color: #666;
    cursor: pointer;
    transition: all 0.2s ease;
    padding: 0;
}

.icon-button:hover {
    background-color: #f0f0f0;
    color: #333;
}

.icon-button:active {
    transform: scale(0.95);
    background-color: #e8e8e8;
}

.icon-button:focus {
    outline: none;
    box-shadow: 0 0 0 2px #f0f0f0;
}

.save-icon:hover {
    color: #007bff;
}

.delete-icon:hover {
    color: #dc3545;
}

.no-selection {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #aaa;
}
</style>