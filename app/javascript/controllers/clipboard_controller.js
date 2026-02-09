import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["source", "button", "buttonText", "copyIcon", "checkIcon"]

    copy() {
        // Select and copy the text
        this.sourceTarget.select()
        this.sourceTarget.setSelectionRange(0, 99999) // For mobile devices
        
        try {
            // Try using the modern Clipboard API first
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(this.sourceTarget.value).then(() => {
                    this.showSuccess()
                }).catch(() => {
                    // Fallback to execCommand
                    this.fallbackCopy()
                })
            } else {
                this.fallbackCopy()
            }
        } catch (err) {
            this.fallbackCopy()
        }
    }

    fallbackCopy() {
        try {
            document.execCommand("copy")
            this.showSuccess()
        } catch (err) {
            console.error("Failed to copy text: ", err)
        }
    }

    showSuccess() {
        // Visual feedback - change button appearance
        if (this.hasButtonTarget) {
            this.buttonTarget.classList.remove("bg-indigo-600", "hover:bg-indigo-700")
            this.buttonTarget.classList.add("bg-green-600", "hover:bg-green-700")
        }

        // Change button text
        if (this.hasButtonTextTarget) {
            this.buttonTextTarget.textContent = "Copied!"
        }

        // Swap icons
        if (this.hasCopyIconTarget && this.hasCheckIconTarget) {
            this.copyIconTarget.classList.add("hidden")
            this.checkIconTarget.classList.remove("hidden")
        }

        // Reset after 2 seconds
        setTimeout(() => {
            this.resetButton()
        }, 2000)
    }

    resetButton() {
        if (this.hasButtonTarget) {
            this.buttonTarget.classList.add("bg-indigo-600", "hover:bg-indigo-700")
            this.buttonTarget.classList.remove("bg-green-600", "hover:bg-green-700")
        }

        if (this.hasButtonTextTarget) {
            this.buttonTextTarget.textContent = "Copy"
        }

        if (this.hasCopyIconTarget && this.hasCheckIconTarget) {
            this.copyIconTarget.classList.remove("hidden")
            this.checkIconTarget.classList.add("hidden")
        }
    }
}
