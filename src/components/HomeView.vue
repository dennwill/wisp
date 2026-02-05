<script setup>
import { onMounted, ref } from 'vue';
import NotesSidebar from './NotesSidebar.vue';
import NotesEditor from './NotesEditor.vue';
import router from '@/router';
import { useNotesStore } from '@/stores/notes';
import LoadingView from './LoadingView.vue';
    

const isLoggedIn = ref(false)
const userName = ref('')
const isLoading = ref(true)

const notesStore = useNotesStore()
onMounted(async () => {
    try {
        const userData = sessionStorage.getItem('user')
        if (userData) {
            const user = JSON.parse(userData)
            isLoggedIn.value = true
            userName.value = user.user_metadata?.first_name || user.email

            await notesStore.fetchNotes()

        } else {
            notesStore.notes = [
            { id: 1, title: 'Welcome to Wisp', content: 'This is a sample note. Login to see your own notes!' },
            { id: 2, title: 'Getting Started', content: 'Create an account to start taking notes.' }
            ]
            if (notesStore.notes.length > 0) {
            notesStore.selectNote(notesStore.notes[0])
            }
        }
    } catch (err) {
        console.log('Error fetching data', err)
    } finally {
        isLoading.value = false
    }  
})

const logout = () => {
    sessionStorage.clear()
    router.push('/login')
}
</script>

<template>
  <div v-if="isLoading"><LoadingView /></div>
  <div v-else>
    <nav class="navbar">
      <div class="navbar-brand">
        <h1>Wisp</h1>
      </div>
      <div class="navbar-menu">
        <span v-if="isLoggedIn" class="user-welcome">Welcome, {{ userName }}!</span>
        <RouterLink to="/login" class="nav-link" v-if="!isLoggedIn">Login</RouterLink>
        <RouterLink to="/register" class="nav-link nav-link-primary" v-if="!isLoggedIn">Register</RouterLink>
        <button class="nav-button" @click="logout" v-if="isLoggedIn">Log Out</button>
      </div>
    </nav>
    <main>
        <div class="content-container">
            <NotesSidebar />
            <NotesEditor />
        </div>
    </main>
  </div>
</template>

<style scoped>

.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30px;
  height: 70px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.navbar-brand h1 {
  color: white;
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.navbar-menu {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-welcome {
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  font-size: 14px;
}

.nav-link {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.3s ease;
  font-size: 14px;
}

.nav-link:hover {
  color: white;
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-link-primary {
  background-color: rgba(255, 255, 255, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.nav-link-primary:hover {
  background-color: rgba(255, 255, 255, 0.35);
}

.nav-button {
  background-color: white;
  color: #667eea;
  border: none;
  padding: 8px 20px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.nav-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.content-container {
  display: flex;
  flex-direction: row;
  gap: 20px;
  margin-top: 20px;
  height: 80vh;
  padding: 0 30px;
}

.sidebar {
  flex: 0 0 250px;
  border-right: 1px solid #ddd;
}

.editor {
  flex: 1;
  padding: 0 20px;
}


</style>
