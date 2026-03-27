import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = { href: String }

  connect() {
    this.timer = null
    this.longPressDuration = 500 // ms

    this.startX = null
    this.startY = null
    this.longPressTriggered = false
  }

  pointerDown(event) {
    // Record starting position (for movement cancel)
    this.startX = event.clientX
    this.startY = event.clientY
    this.longPressTriggered = false

    this.timer = setTimeout(() => {
      this.showDelete()
      this.longPressTriggered = true
      this.timer = null
    }, this.longPressDuration)
  }

  pointerUp() {
    // If timer still exists → it was a short press
    if (this.timer) {
      clearTimeout(this.timer)
      this.navigate()
    }
  }

  pointerMove(event) {
    if (!this.timer) return

    const dx = Math.abs(event.clientX - this.startX)
    const dy = Math.abs(event.clientY - this.startY)

    // Cancel long press if user moves finger/mouse too much
    if (dx > 10 || dy > 10) {
      clearTimeout(this.timer)
      this.timer = null
    }
  }

  pointerLeave() {
    this.cancel()
  }

  cancel() {
    if (this.timer) {
      clearTimeout(this.timer)
      this.timer = null
    }
  }

  showDelete() {
    const btn = this.element.querySelector(".delete-btn")
    if (btn) btn.classList.remove("hidden")
  }

  navigate() {
    // Prevent navigation if long press already triggered
    if (this.longPressTriggered) return

    if (this.hasHrefValue) {
      window.location.href = this.hrefValue
    }
  }

  stop(event) {
    // Prevent delete button click from bubbling to panel
    event.stopPropagation()
  }
}
