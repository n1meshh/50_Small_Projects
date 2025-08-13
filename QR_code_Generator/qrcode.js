const qrinput = document.getElementById("input-link");
const genBTN = document.getElementById("gen-BTN");
const qrimg = document.getElementById("qr-img");
console.log(qrinput , genBTN ,qrimg);
const qrcontainer = document.querySelector(".qr-container");


genBTN.addEventListener("click", () => {
    let qrinputvalue = qrinput.value;
  
    if (qrinputvalue === "") {
      alert("Enter Something");
    } else {
      qrimg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrinputvalue}`;
      qrimg.alt = `QR code for ${qrinputvalue}`;
  
      // Check if download button already exists
      if (!document.querySelector(".download-btn")) {
        const downloadbtn = document.createElement("button");
        downloadbtn.classList.add("download-btn");
        downloadbtn.textContent = "Download";
  
     
  
        qrimg.after(downloadbtn);
      }
    }
    

  
    qrinput.value = "";
  });
  
