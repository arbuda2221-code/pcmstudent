function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user && pass) {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
  } else {
    alert("Enter details");
  }
}

// PDF DATA (yaha tum apne link dalna)
const data = {
  maths: [
    {
      title: "Maths Chapter 1",
      link: "https://drive.google.com/file/d/1YhTAoDtcscTGD5dYcx5Pn-WvqBELQHzF/view?usp=drivesdk.pdf"
    }
  ],
  bio: [
    {
      title: "Biology Chapter 1",
      link: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    }
  ],
  phy: [
    {
      title: "Physics chapter 1",
      link: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    }
  ],
  chemisyry: [
    {
      title: "chemistry chapter 1",
      link: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    }
  ]
};

function showSubject(subject) {
  let content = document.getElementById("content");
  content.innerHTML = "";

  data[subject].forEach(item => {
    content.innerHTML += `
      <div class="card">
        <h3>${item.title}</h3>
        <button onclick="openPDF('${item.link}')">Open</button>
        <button onclick="downloadPDF('${item.link}')">Download</button>
      </div>
    `;
  });
}

function openPDF(link) {
  window.open(link, "_blank");
}

function downloadPDF(link) {
  let a = document.createElement("a");
  a.href = link;
  a.download = "";
  a.click();
}

