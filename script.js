document.addEventListener("DOMContentLoaded", function () {

  const inputBox = document.getElementById("input-box");
  const listContainer = document.getElementById("list-container");
  const completedCounter = document.getElementById("completed-counter");
  const uncompletedCounter = document.getElementById("uncompleted-counter");

  function addTask() {
    const taskText = inputBox.value.trim();

    if (taskText === "") {
      alert("Please write down a task");
      return;
    }

    // 📅 FULL DATE + TIME
    const now = new Date();
    const timestamp = now.toLocaleString([], {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const li = document.createElement("li");

    li.innerHTML = `
      <div>
        <label>
          <input type="checkbox">
          <span>${taskText}</span>
        </label>
        <div class="time">📅 ${timestamp}</div>
      </div>

      <div>
        <span class="edit-btn">Edit</span>
        <span class="delete-btn">Delete</span>
      </div>
    `;

    listContainer.appendChild(li);
    inputBox.value = "";

    const checkbox = li.querySelector("input");
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");
    const taskSpan = li.querySelector("label span");

    checkbox.addEventListener("change", () => {
      li.classList.toggle("completed", checkbox.checked);
      updateCounters();
    });

    editBtn.addEventListener("click", () => {
      const updatedText = prompt("Edit task:", taskSpan.textContent);

      if (updatedText !== null && updatedText.trim() !== "") {
        taskSpan.textContent = updatedText.trim();
        li.classList.remove("completed");
        checkbox.checked = false;
        updateCounters();
      }
    });

    deleteBtn.addEventListener("click", () => {
      li.remove();
      updateCounters();
    });

    updateCounters();
  }

  function updateCounters() {
    const completedTasks = document.querySelectorAll(".completed").length;
    const totalTasks = document.querySelectorAll("#list-container li").length;

    completedCounter.textContent = completedTasks;
    uncompletedCounter.textContent = totalTasks - completedTasks;
  }

  inputBox.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      addTask();
    }
  });

  window.addTask = addTask;

});
