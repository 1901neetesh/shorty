import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["input", "button", "buttonText", "buttonIcon", "loadingIcon"]

    submit(event) {
        // Validate URL
        const url = this.inputTarget.value.trim()
        if (!url) {
            event.preventDefault()
            this.inputTarget.focus()
            return
        }

        // Show loading state
        this.setLoadingState(true)
    }

    setLoadingState(loading) {
        if (loading) {
            // Disable button
            this.buttonTarget.disabled = true
            this.buttonTarget.classList.add("opacity-75", "cursor-not-allowed")
            
            // Hide normal icon, show loading icon
            if (this.hasButtonIconTarget) {
                this.buttonIconTarget.classList.add("hidden")
            }
            if (this.hasLoadingIconTarget) {
                this.loadingIconTarget.classList.remove("hidden")
            }
            
            // Update text
            if (this.hasButtonTextTarget) {
                this.buttonTextTarget.textContent = "Shortening..."
            }
        } else {
            // Re-enable button
            this.buttonTarget.disabled = false
            this.buttonTarget.classList.remove("opacity-75", "cursor-not-allowed")
            
            // Show normal icon, hide loading icon
            if (this.hasButtonIconTarget) {
                this.buttonIconTarget.classList.remove("hidden")
            }
            if (this.hasLoadingIconTarget) {
                this.loadingIconTarget.classList.add("hidden")
            }
            
            // Reset text
            if (this.hasButtonTextTarget) {
                this.buttonTextTarget.textContent = "Shorten URL"
            }
        }
    }
}
