import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = { href: String }

  connect() {
    this.timer = null
    this.longPressDuration = 500

    this.startX = null
    this.startY = null

    this.longPressTriggered = false
    this.isRevealed = false // 👈 NEW
  }

  pointerDown(event) {
    this.startX = event.clientX
    this.startY = event.clientY
    this.longPressTriggered = false

    this.element.classList.add("is-pressing") // 👈 NEW

    this.timer = setTimeout(() => {
      this.toggleDelete()
      this.longPressTriggered = true
      this.timer = null
      this.element.classList.remove("is-pressing")
    }, this.longPressDuration)
  }

  pointerUp() {
    this.element.classList.remove("is-pressing") // 👈 NEW

    if (this.timer) {
      clearTimeout(this.timer)
      this.navigate()
    }
  }

  pointerMove(event) {
    if (!this.timer) return

    const dx = Math.abs(event.clientX - this.startX)
    const dy = Math.abs(event.clientY - this.startY)

    if (dx > 10 || dy > 10) {
      this.cancel()
    }
  }

  pointerLeave() {
    this.cancel()
  }

  cancel() {
    this.element.classList.remove("is-pressing") // 👈 NEW

    if (this.timer) {
      clearTimeout(this.timer)
      this.timer = null
    }
  }

  toggleDelete() {
    const btn = this.element.querySelector(".delete-btn")
    if (!btn) return

    this.isRevealed = !this.isRevealed

    btn.classList.toggle("hidden", !this.isRevealed)
    this.element.classList.toggle("is-revealed", this.isRevealed) // 👈 useful hook
  }

  navigate() {
    if (this.longPressTriggered) return

    if (this.hasHrefValue) {
      window.location.href = this.hrefValue
    }
  }

  stop(event) {
    event.stopPropagation()
  }
}
