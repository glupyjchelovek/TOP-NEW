document.getElementById("resBtn").addEventListener("click", function() {
  const name = document.getElementById("resName").value
  const phone = document.getElementById("resPhone").value
  const date = document.getElementById("resDate").value

  if (!name || !phone || !date) {
    alert("Пожалуйста, заполните все поля")
    return
  }

  document.getElementById("resConfirm").style.display = "block"

  document.getElementById("resConfirm").scrollIntoView({
    behavior: "smooth"
  })
})
