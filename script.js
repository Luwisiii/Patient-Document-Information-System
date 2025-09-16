document.addEventListener("DOMContentLoaded", () => {
  const currentPage = document.body.dataset.page;

  if (currentPage === "questionnaire") {
    const steps = document.querySelectorAll(".section");
    const nextBtns = document.querySelectorAll(".btn-next");
    const prevBtns = document.querySelectorAll(".btn-prev");
    const progressSteps = document.querySelectorAll(".progress-step");
    const form = document.getElementById("questionnaireForm");
    let currentStep = 0;

    // Progress bar update
    function updateForm(stepIndex) {
      steps.forEach((sec, i) => {
        sec.classList.toggle("active", i === stepIndex);
        if (i < stepIndex) {
          progressSteps[i].classList.add("completed");
          progressSteps[i].classList.remove("active");
        } else if (i === stepIndex) {
          progressSteps[i].classList.add("active");
          progressSteps[i].classList.remove("completed");
        } else {
          progressSteps[i].classList.remove("active", "completed");
        }
      });
    }
    
    // Next / Prev
    nextBtns.forEach(btn =>
      btn.addEventListener("click", () => {
        const currentSection = steps[currentStep];
        const inputs = currentSection.querySelectorAll("input, select, textarea");
        let valid = true;
        inputs.forEach(input => {
          if (input.hasAttribute("required") && !input.value.trim()) {
            valid = false;
            input.classList.add("input-error");
          } else {
            input.classList.remove("input-error");
          }
        });
        if (!valid) { alert("Please fill all required fields in this step."); return; }
        if (currentStep < steps.length - 1) currentStep++;
        updateForm(currentStep);
      })
    );
    
    prevBtns.forEach(btn =>
      btn.addEventListener("click", () => {
        if (currentStep > 0) currentStep--;
        updateForm(currentStep);
      })
    );

    // Form submit
    form.addEventListener("submit", e => {
      e.preventDefault();

      const dobVal = document.getElementById("dob").value;
      const dob = dobVal ? new Date(dobVal) : null;
      const age = dob ? new Date().getFullYear() - dob.getFullYear() : "N/A";

      const conditions = Array.from(document.querySelectorAll('input[name="conditionsList"]:checked')).map(c => c.value);

      const record = {
        photo: "avatar.png",
        fullname: document.getElementById("fullname").value || "N/A",
        dob: dobVal || "N/A",
        age: age,
        pronouns: document.getElementById("pronouns").value || "N/A",
        gender: document.getElementById("gender").value || "N/A",
        address: document.getElementById("address").value || "",
        city: document.getElementById("city").value || "",
        state: document.getElementById("state").value || "",
        zip: document.getElementById("zip").value || "",
        email: document.getElementById("email").value || "N/A",
        phone: document.getElementById("phone").value || "N/A",
        exercise: document.getElementById("exercise").value || "N/A",
        diet: document.getElementById("diet").value || "N/A",
        sleep: document.getElementById("sleep").value || "N/A",
        smoke: document.getElementById("smoke").value || "N/A",
        alcohol: document.getElementById("alcohol").value || "N/A",
        recreational: document.getElementById("recreational").value || "N/A",
        occupation: document.getElementById("occupation").value || "N/A",
        healthBarriers: document.getElementById("healthBarriers").value || "N/A",
        healthBarriersDesc: document.getElementById("healthBarriersDesc").value || "N/A",
        conditions: conditions,
        medications: document.getElementById("medications").value || "N/A",
        allergies: document.getElementById("allergies").value || "N/A",
        surgeries: document.getElementById("surgeries").value || "N/A",
        emergencyName: document.getElementById("emergencyName").value || "N/A",
        emergencyPhone: document.getElementById("emergencyPhone").value || "N/A",
        relationship: document.getElementById("relationship").value || "N/A",
        provider: document.getElementById("provider").value || "N/A",
        policyNumber: document.getElementById("policyNumber").value || "N/A",
        groupNumber: document.getElementById("groupNumber").value || "N/A",
        policyholderName: document.getElementById("policyholderName").value || "N/A",
        role: "Patient"
      };

      let patients = JSON.parse(localStorage.getItem("patients")) || [];
      patients.push(record);
      localStorage.setItem("patients", JSON.stringify(patients));

      alert("Patient record saved!");
      window.location.href = "index.html";
    });
    
    updateForm(currentStep);
  }

  

  // ------------------------ INDEX PAGE ------------------------
  if (currentPage === "index") {
    const tableBody = document.querySelector("#patientTable tbody");
    if (!tableBody) return;

    let patients = JSON.parse(localStorage.getItem("patients")) || [];
    patients.forEach((p, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><img src="${p.photo || "avatar.png"}" alt="Patient Photo" class="patient-photo"></td>
        <td>${p.fullname}</td>
        <td>${p.age}</td>
        <td>${p.gender}</td>
        <td>${p.emergencyName} (${p.emergencyPhone})</td>
        <td class="actions">
          <button class="btn-icon btn-view" data-index="${index}">
            <i class="fas fa-eye"></i>
          </button>
          <button class="btn-icon btn-delete" data-index="${index}">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      `;
      tableBody.appendChild(row);
    });
    
    // View button
    document.querySelectorAll(".btn-view").forEach(btn =>
      btn.addEventListener("click", () => {
        const index = btn.getAttribute("data-index");
        window.location.href = `patient.html?id=${index}`;
      })
    );
    
    // Delete button
    document.querySelectorAll(".btn-delete").forEach(btn =>
      btn.addEventListener("click", () => {
        const index = btn.getAttribute("data-index");
        let patients = JSON.parse(localStorage.getItem("patients")) || [];
        if (confirm(`Delete record for ${patients[index].fullname}?`)) {
          patients.splice(index, 1);
          localStorage.setItem("patients", JSON.stringify(patients));
          window.location.reload();
        }
      })
    );
  }
});
