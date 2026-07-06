const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");

const emailContent = document.getElementById("emailContent");
const fileInput = document.getElementById("fileInput");

const score = document.getElementById("score");
const riskLevel = document.getElementById("riskLevel");
const indicatorCount = document.getElementById("indicatorCount");

const reputation = document.getElementById("reputation");
const urlCount = document.getElementById("urlCount");

const results = document.getElementById("results");
const extractedData = document.getElementById("extractedData");

// TXT FILE UPLOAD

fileInput.addEventListener("change", function(){

const file = fileInput.files[0];

if(!file) return;

const reader = new FileReader();

reader.onload = function(e){

    emailContent.value = e.target.result;

};

reader.readAsText(file);

});

// ANALYZE EMAIL

analyzeBtn.addEventListener("click", function(){

const email = emailContent.value;

const lowerEmail = email.toLowerCase();

let threatScore = 0;

let findings = [];

let extracted = [];

// URGENT LANGUAGE

const urgentWords = [
    "urgent",
    "immediately",
    "verify now",
    "act now",
    "within 24 hours",
    "suspended"
];

urgentWords.forEach(word => {

    if(lowerEmail.includes(word)){

        threatScore += 15;

        findings.push(
            "⚠ Urgent Language Detected: " + word
        );

    }

});

// SCAM TERMS

const scamWords = [
    "free",
    "winner",
    "congratulations",
    "claim your prize",
    "click here",
    "exclusive offer",
    "limited time",
    "act now",
    "lottery",
    "winner",
    "prize",
    "reward",
    "free money",
    "cash reward"
];

scamWords.forEach(word => {

    if(lowerEmail.includes(word)){

        threatScore += 15;

        findings.push(
            "⚠ Scam Indicator: " + word
        );

    }

});

// CREDENTIAL THEFT

const credentialWords = [
    "password",
    "login",
    "verify account",
    "update credentials",
    "bank account"
];

credentialWords.forEach(word => {

    if(lowerEmail.includes(word)){

        threatScore += 20;

        findings.push(
            "⚠ Credential Theft Attempt: " + word
        );

    }

});

// GENERIC GREETINGS

const greetings = [
    "dear customer",
    "dear user",
    "valued customer",
    "account holder"
];

greetings.forEach(word => {

    if(lowerEmail.includes(word)){

        threatScore += 10;

        findings.push(
            "⚠ Generic Greeting Detected"
        );

    }

});

// EMAIL EXTRACTION

const emails =
email.match(
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g
) || [];

if(emails.length > 0){

    extracted.push(
        "<strong>Emails Found:</strong><br>" +
        emails.join("<br>")
    );

}

// URL EXTRACTION

const urls =
email.match(
    /(https?:\/\/[^\s]+)/g
) || [];

urlCount.textContent = urls.length;

if(urls.length > 0){

    threatScore += 20;

    findings.push(
        "⚠ URLs Detected"
    );

    extracted.push(
        "<strong>URLs Found:</strong><br>" +
        urls.join("<br>")
    );

}

// DOMAIN EXTRACTION

let domains = [];

urls.forEach(url => {

    try{

        const hostname =
        new URL(url).hostname;

        domains.push(hostname);

    }
    catch(error){

    }

});

if(domains.length > 0){

    extracted.push(
        "<strong>Domains Found:</strong><br>" +
        domains.join("<br>")
    );

}

// REPUTATION SCORE

let reputationScore = 100;

domains.forEach(domain => {

    if(
        domain.includes("bit.ly") ||
        domain.includes("tinyurl") ||
        domain.includes("free") ||
        domain.includes("reward") ||
        domain.includes("fake") ||
        domain.includes("phish") ||
        domain.includes("malicious") ||
        domain.includes("suspicious")  
    ){

        reputationScore -= 30;

    }

});

if(reputationScore >= 80){

    reputation.innerHTML =
    '<span class="low">TRUSTED</span>';

}
else if(reputationScore >= 50){

    reputation.innerHTML =
    '<span class="medium">SUSPICIOUS</span>';

}
else{

    reputation.innerHTML =
    '<span class="high">MALICIOUS</span>';

    threatScore += 25;

}

// LIMIT SCORE

if(threatScore > 100){
    threatScore = 100;
}

score.textContent =
threatScore + "%";

indicatorCount.textContent =
findings.length;

// RISK LEVEL

if(threatScore >= 70){

    riskLevel.innerHTML =
    '<span class="high">HIGH RISK</span>';

}
else if(threatScore >= 40){

    riskLevel.innerHTML =
    '<span class="medium">MEDIUM RISK</span>';

}
else{

    riskLevel.innerHTML =
    '<span class="low">LOW RISK</span>';

}

// RESULTS

if(findings.length === 0){

    results.innerHTML =
    "✅ No suspicious indicators detected.";

}
else{

    results.innerHTML =
    findings.join("<br>");

}

// EXTRACTED DATA

if(extracted.length === 0){

    extractedData.innerHTML =
    "No indicators extracted.";

}
else{

    extractedData.innerHTML =
    extracted.join("<br><br>");

}


});

// CLEAR BUTTON

clearBtn.addEventListener("click", function(){

emailContent.value = "";

score.textContent = "0%";

riskLevel.textContent = "SAFE";

indicatorCount.textContent = "0";

reputation.textContent = "UNKNOWN";

urlCount.textContent = "0";

results.innerHTML =
"No analysis performed.";

extractedData.innerHTML =
"No indicators extracted.";

});
