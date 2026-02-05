import CryptoJS from 'crypto-js'

// Encryption key - ideally should be derived from user password or stored securely
// For now, we'll use a combination of user ID and a secret key
const getEncryptionKey = (userId) => {
  const secretKey = import.meta.env.VITE_ENCRYPTION_KEY || 'default-secret-key'
  return userId + secretKey
}

export const encryptData = (plainText, userId) => {
  if (!plainText) return ''
  
  try {
    const key = getEncryptionKey(userId)
    const encrypted = CryptoJS.AES.encrypt(plainText, key).toString()
    return encrypted
  } catch (error) {
    console.error('Encryption error:', error)
    return plainText // Fallback to plain text if encryption fails
  }
}

export const decryptData = (encryptedText, userId) => {
  if (!encryptedText) return ''
  
  try {
    const key = getEncryptionKey(userId)
    const decrypted = CryptoJS.AES.decrypt(encryptedText, key).toString(CryptoJS.enc.Utf8)
    return decrypted
  } catch (error) {
    console.error('Decryption error:', error)
    return encryptedText
  }
}

export const encryptNote = (note, userId) => {
  return {
    ...note,
    title: encryptData(note.title, userId),
    content: encryptData(note.content, userId)
  }
}

export const decryptNote = (note, userId) => {
  return {
    ...note,
    title: decryptData(note.title, userId),
    content: decryptData(note.content, userId)
  }
}
