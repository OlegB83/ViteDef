import './style.css'

// Counter functionality
let count = 0
const counterBtn = document.querySelector('#counter-btn')

function updateCounter() {
  counterBtn.textContent = `Click me! Count: ${count}`
}

counterBtn.addEventListener('click', () => {
  count++
  updateCounter()
  
  // Add a little animation
  counterBtn.style.transform = 'scale(0.95)'
  setTimeout(() => {
    counterBtn.style.transform = 'scale(1)'
  }, 100)
})

// Theme color picker functionality
const colorPicker = document.querySelector('#theme-color')
const root = document.documentElement

colorPicker.addEventListener('input', (e) => {
  const newColor = e.target.value
  root.style.setProperty('--primary-color', newColor)
  
  // Create a slightly darker version for secondary color
  const r = parseInt(newColor.slice(1, 3), 16)
  const g = parseInt(newColor.slice(3, 5), 16)
  const b = parseInt(newColor.slice(5, 7), 16)
  
  const secondaryColor = `rgb(${Math.max(0, r - 30)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 30)})`
  root.style.setProperty('--secondary-color', secondaryColor)
})

// Welcome message
console.log('🚀 Vite Web App loaded successfully!')
console.log('Server running on port 3000 with hot module replacement enabled')

// Add some interactive features
document.addEventListener('DOMContentLoaded', () => {
  // Add loading effect to feature cards
  const featureCards = document.querySelectorAll('.feature-card')
  
  featureCards.forEach((card, index) => {
    card.style.opacity = '0'
    card.style.transform = 'translateY(20px)'
    
    setTimeout(() => {
      card.style.transition = 'all 0.6s ease'
      card.style.opacity = '1'
      card.style.transform = 'translateY(0)'
    }, index * 200)
  })
  
  // Add keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target === document.body) {
      e.preventDefault()
      counterBtn.click()
    }
  })
})

// Hot module replacement for development
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    console.log('🔥 Hot module replacement active')
  })
}
