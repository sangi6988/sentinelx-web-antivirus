const scanBtn = document.getElementById("scanBtn");
const resultDiv = document.getElementById("result");
const userInput = document.getElementById("userInput");

scanBtn.addEventListener("click", function() {
    const input = userInput.value.trim();
    if (input === "") {
        resultDiv.innerHTML = "Please enter a URL or file name.";
        return;
    }

    resultDiv.innerHTML = "🔍 Scanning...";
    resultDiv.className = "scanning";

    setTimeout(function() {
        const inputLower = input.toLowerCase();
        
        if (/virus|malware|trojan|exe|bat|scr/i.test(inputLower)) {
            resultDiv.innerHTML = "⚠️ <strong>THREAT DETECTED!</strong><br>Suspicious malware found!";
            resultDiv.className = "threat";
        }
        else if (/unprotected|weak|old|outdated|vulnerable/i.test(inputLower) || inputLower.length < 5) {
            resultDiv.innerHTML = "🔓 <strong>WARNING:</strong><br>File is unprotected!";
            resultDiv.className = "threat";
        }
        else {
            resultDiv.innerHTML = "✅ <strong>SAFE</strong><br>No threats found!";
            resultDiv.className = "safe";
        }
    }, 2000);
});
