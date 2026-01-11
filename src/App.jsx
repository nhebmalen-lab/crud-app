import { useState, useEffect } from 'react'
import './App.css'
// Uncomment the line below when ready to integrate with backend API
// import { fetchUsers, createUser, updateUser, deleteUser } from './services/api'

function App() {
  const [users, setUsers] = useState([
    { id: 1, firstName: 'Dhruvi', lastName: 'Bhayani', email: 'dhruvi@gmail.com' },
    { id: 2, firstName: 'Mishva', lastName: 'Prajapati', email: 'mishva@gmail.com' },
    { id: 3, firstName: 'Mansi', lastName: 'Isamaliya', email: 'mansi@gmail.com' },
    { id: 4, firstName: 'Zeel', lastName: 'Panchal', email: 'zeel@gmail.com' }
  ])
  
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('add') // 'add', 'edit', 'view'
  const [selectedUser, setSelectedUser] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: ''
  })

  // Reset form and close modal
  const closeModal = () => {
    setShowModal(false)
    setSelectedUser(null)
    setFormData({ firstName: '', lastName: '', email: '' })
  }

  // Open modal for adding new user
  const handleAddUser = () => {
    setModalType('add')
    setSelectedUser(null)
    setFormData({ firstName: '', lastName: '', email: '' })
    setShowModal(true)
  }

  // Open modal for viewing user
  const handleViewUser = (user) => {
    setModalType('view')
    setSelectedUser(user)
    setFormData({ firstName: user.firstName, lastName: user.lastName, email: user.email })
    setShowModal(true)
  }

  // Open modal for editing user
  const handleEditUser = (user) => {
    setModalType('edit')
    setSelectedUser(user)
    setFormData({ firstName: user.firstName, lastName: user.lastName, email: user.email })
    setShowModal(true)
  }

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle form submission (Add/Edit)
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      if (modalType === 'add') {
        // Using API service (uncomment when backend is ready):
        // const newUser = await createUser(formData)
        // setUsers([...users, newUser])
        
        // Temporary local state update (remove when using API):
        const newUser = {
          id: users.length + 1,
          ...formData
        }
        setUsers([...users, newUser])
      } else if (modalType === 'edit') {
        // Using API service (uncomment when backend is ready):
        // const updatedUser = await updateUser(selectedUser.id, formData)
        // setUsers(users.map(user => user.id === updatedUser.id ? updatedUser : user))
        
        // Temporary local state update (remove when using API):
        setUsers(users.map(user => 
          user.id === selectedUser.id 
            ? { ...user, ...formData }
            : user
        ))
      }
      closeModal()
    } catch (error) {
      console.error(`Error ${modalType === 'add' ? 'adding' : 'updating'} user:`, error)
      alert(`Failed to ${modalType === 'add' ? 'add' : 'update'} user. Please try again.`)
    }
  }

  // Handle delete user
  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        // Using API service (uncomment when backend is ready):
        // await deleteUser(userId)
        // setUsers(users.filter(user => user.id !== userId))
        
        // Temporary local state update (remove when using API):
        setUsers(users.filter(user => user.id !== userId))
      } catch (error) {
        console.error('Error deleting user:', error)
        alert('Failed to delete user. Please try again.')
      }
    }
  }

  // Load users on component mount (uncomment when backend is ready):
  // useEffect(() => {
  //   const loadUsers = async () => {
  //     try {
  //       const usersData = await fetchUsers()
  //       setUsers(usersData)
  //     } catch (error) {
  //       console.error('Error loading users:', error)
  //     }
  //   }
  //   loadUsers()
  // }, [])

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">Full stack Application</h1>
        <button className="btn btn-primary" onClick={handleAddUser}>
          Add User
        </button>
      </header>

      {/* User Table */}
      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>#</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.email}</td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="btn btn-view" 
                      onClick={() => handleViewUser(user)}
                    >
                      View
                    </button>
                    <button 
                      className="btn btn-edit" 
                      onClick={() => handleEditUser(user)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-delete" 
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {modalType === 'add' && 'Add User'}
                {modalType === 'edit' && 'Edit User'}
                {modalType === 'view' && 'User Details'}
              </h2>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="user-form">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  disabled={modalType === 'view'}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  disabled={modalType === 'view'}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={modalType === 'view'}
                  required
                />
              </div>
              
              {modalType !== 'view' && (
                <div className="form-actions">
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {modalType === 'add' ? 'Add User' : 'Update User'}
                  </button>
                </div>
              )}
              
              {modalType === 'view' && (
                <div className="form-actions">
                  <button type="button" className="btn btn-primary" onClick={closeModal}>
                    Close
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
