const serviceTable = document.querySelector("#serviceInputTable tbody");
const previewBody = document.getElementById("previewBody");

function addRow(service = "", amount = "") {
  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td><input value="${service}" oninput="updatePreview()"></td>
    <td><input type="number" value="${amount}" oninput="updatePreview()"></td>
    <td><button onclick="this.parentElement.parentElement.remove(); updatePreview()">❌</button></td>
  `;
  serviceTable.appendChild(tr);
  updatePreview();
}

function numberToWords(num) {
  const ones = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten",
    "Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
  const tens = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];

  if (num === 0) return "Zero Only";

  function convert(n) {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n/10)] + " " + ones[n%10];
    if (n < 1000) return ones[Math.floor(n/100)] + " Hundred " + convert(n%100);
    if (n < 100000) return convert(Math.floor(n/1000)) + " Thousand " + convert(n%1000);
    return "";
  }
  return convert(num) + " Only";
}

function updatePreview() {
  document.getElementById("pCompany").innerText = companyName.value;
  document.getElementById("pAddress").innerText = companyAddress.value;
  document.getElementById("pClient").innerText = clientName.value;
  document.getElementById("pClientAddress").innerText = clientAddress.value;
  document.getElementById("pTerms").innerText = terms.value;
  document.getElementById("pDate").innerText = new Date().toLocaleDateString();
  document.getElementById("pDocType").innerText =
    docType.value + " FOR PEST CONTROL SERVICE";

  previewBody.innerHTML = "";
  let total = 0;

  [...serviceTable.children].forEach((row, i) => {
    const service = row.children[0].querySelector("input").value;
    const amount = Number(row.children[1].querySelector("input").value || 0);
    total += amount;

    previewBody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${service}</td>
        <td>${amount.toFixed(2)}</td>
      </tr>
    `;
  });

  document.getElementById("totalAmount").innerText = total.toFixed(2);
  document.getElementById("amountWords").innerText = numberToWords(total);
}

/* Initial setup */
addRow("Termite Control Service", 12000);
updatePreview();
