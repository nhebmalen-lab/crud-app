// // API Service for User Management
// // Replace the base URL with your actual backend API URL

// const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:3000/api'

// /**
//  * Fetch all users
//  * @returns {Promise<Array>} Array of user objects
//  */
// export const fetchUsers = async () => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/users`)
//     if (!response.ok) {
//       throw new Error('Failed to fetch users')
//     }
//     return await response.json()
//   } catch (error) {
//     console.error('Error fetching users:', error)
//     throw error
//   }
// }

// /**
//  * Create a new user
//  * @param {Object} userData - User data (firstName, lastName, email)
//  * @returns {Promise<Object>} Created user object
//  */
// export const createUser = async (userData) => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/users`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(userData),
//     })
//     if (!response.ok) {
//       throw new Error('Failed to create user')
//     }
//     return await response.json()
//   } catch (error) {
//     console.error('Error creating user:', error)
//     throw error
//   }
// }

// /**
//  * Update an existing user
//  * @param {number|string} userId - User ID
//  * @param {Object} userData - Updated user data
//  * @returns {Promise<Object>} Updated user object
//  */
// export const updateUser = async (userId, userData) => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
//       method: 'PUT',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(userData),
//     })
//     if (!response.ok) {
//       throw new Error('Failed to update user')
//     }
//     return await response.json()
//   } catch (error) {
//     console.error('Error updating user:', error)
//     throw error
//   }
// }

// /**
//  * Delete a user
//  * @param {number|string} userId - User ID
//  * @returns {Promise<void>}
//  */
// export const deleteUser = async (userId) => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
//       method: 'DELETE',
//     })
//     if (!response.ok) {
//       throw new Error('Failed to delete user')
//     }
//   } catch (error) {
//     console.error('Error deleting user:', error)
//     throw error
//   }
// }

// /**
//  * Get a single user by ID
//  * @param {number|string} userId - User ID
//  * @returns {Promise<Object>} User object
//  */
// export const getUserById = async (userId) => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/users/${userId}`)
//     if (!response.ok) {
//       throw new Error('Failed to fetch user')
//     }
//     return await response.json()
//   } catch (error) {
//     console.error('Error fetching user:', error)
//     throw error
//   }
// }
