function initCountdown() {
  const countdownRoot = document.querySelector("[data-countdown-date]")
  if (!countdownRoot) return

  const targetDate = countdownRoot.getAttribute("data-countdown-date")
  if (!targetDate) return

  const target = new Date(targetDate)
  if (Number.isNaN(target.getTime())) return

  const tiles = countdownRoot.querySelectorAll("[data-countdown-target]")

  function updateCountdown() {
    const now = new Date()
    let diff = target.getTime() - now.getTime()

    if (diff <= 0) {
      tiles.forEach((tile) => {
        const label = tile.getAttribute("data-countdown-target") || ""
        tile.querySelector("strong").textContent = "00"
        tile.querySelector("span").textContent = label === "days" ? "Launch Day" : label
        tile.setAttribute("data-pulse", "true")
      })
      clearInterval(interval)
      return
    }

    const units = {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }

    tiles.forEach((tile) => {
      const key = tile.getAttribute("data-countdown-target")
      if (!key || !(key in units)) return

      const value = units[key]
      tile.querySelector("strong").textContent = String(value).padStart(2, "0")

      if (key === "days") {
        tile.setAttribute("data-pulse", value < 5 ? "true" : "false")
      }
    })
  }

  updateCountdown()
  const interval = setInterval(updateCountdown, 1000)
}

function enableSmoothAnchorLinks() {
  const links = document.querySelectorAll('a[href^="#"]')
  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href")
      if (!targetId || targetId === "#") return
      const section = document.querySelector(targetId)
      if (!section) return

      event.preventDefault()
      section.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  })
}

document.addEventListener("DOMContentLoaded", () => {
  initCountdown()
  enableSmoothAnchorLinks()
})
