import { supabase } from "@/utils/supabase";
import { defineStore } from "pinia";
import { ref } from "vue";
import { encryptNote, decryptNote } from "@/utils/encryption";

export const useNotesStore = defineStore('notes', () => {
    const notes = ref([])
    let currentUserId = null

    const fetchNotes = async () => {
        try {
            const { data: { user }, error: authError } = await supabase.auth.getUser()
            if (authError || !user) {
                console.error('User not authenticated')
                return
            }

            currentUserId = user.id

            const { data, error } = await supabase.from('notes').select()
            if (error) {
                console.error('Error fetching notes:', error)
                return
            }

            const decryptedNotes = data.map(note => decryptNote(note, currentUserId))

            // Sort notes by created_at in descending order (most recent first)
            notes.value = decryptedNotes.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))

            selectedNote.value = null
        } catch (error) {
            console.error('Error in fetchNotes:', error)
        }
    }

    const selectedNote = ref()

    const selectNote = (note) => {
        selectedNote.value = note
    }

    const updateNote = (updatedNote) => {
        const index = notes.value.findIndex(n => n.id === updatedNote.id)
        if (index !== -1) {
            notes.value[index] = updatedNote
            selectedNote.value = updatedNote
        }
    }

    const updateNoteInDB = async (updatedNote) => {
    try {
        console.log('Attempting to update note:', updatedNote.id)
        
        // Get current user for encryption
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError || !user) {
            throw new Error('User not authenticated')
        }

        // Encrypt data before saving to database
        const encryptedNote = encryptNote(updatedNote, user.id)

        const { data, error } = await supabase
            .from('notes')
            .update({
                title: encryptedNote.title,
                content: encryptedNote.content,
                updated_at: new Date().toISOString()
            })
            .eq('id', updatedNote.id)

        if (error) {
            console.error('Full error object:', error)
            throw new Error(error.message)
        }

        console.log('Update response:', data)
        updateNote(updatedNote)
        console.log('Note updated successfully')
        
    } catch (error) {
        console.error('Error updating note:', error)
        alert('Failed to save note: ' + error.message)
    }
}

    const addNote = async () => {
        try {
            const { data: { user }, error: authError } = await supabase.auth.getUser()
            if (authError || !user) {
                alert('Please login to create notes')
                return
            }

            const newNote = {
                title: 'Untitled Note',
                content: '',
                user_id: user.id,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            }

            // Encrypt data before saving
            const encryptedNote = encryptNote(newNote, user.id)

            const { data, error } = await supabase
                .from('notes')
                .insert([encryptedNote])
                .select()

            if (error) {
                console.error('Error creating note:', error)
                throw new Error(error.message)
            }

            if (data && data.length > 0) {
                // Decrypt the returned note for display
                const decryptedNote = decryptNote(data[0], user.id)
                notes.value.unshift(decryptedNote)
                selectNote(decryptedNote)
                console.log('Note created successfully')
            }
        } catch (error) {
            console.error('Error adding note:', error)
            alert('Failed to create note: ' + error.message)
        }
    }

    const deleteNote = async (noteId) => {
        try {
            const { error } = await supabase
                .from('notes')
                .delete()
                .eq('id', noteId)

            if (error) {
                console.error('Error deleting note:', error)
                throw new Error(error.message)
            }

            const index = notes.value.findIndex(n => n.id === noteId)
            if (index !== -1) {
                notes.value.splice(index, 1)
                if (selectedNote.value?.id === noteId) {
                    selectedNote.value = notes.value.length > 0 ? notes.value[0] : null
                }
            }
            console.log('Note deleted successfully')
        } catch (error) {
            console.error('Error deleting note:', error)
            alert('Failed to delete note: ' + error.message)
        }
    }

    return { notes, selectedNote, selectNote, updateNote, updateNoteInDB, fetchNotes, addNote, deleteNote }
})